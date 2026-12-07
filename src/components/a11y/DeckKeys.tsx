"use client";

/**
 * DeckKeys: keyboard control of a deck, plus the shortcut help it opens.
 *
 * Arrow keys, Page Up and Page Down, Space, Home and End step through the
 * deck's stops. V switches to reading view and back, and L turns the
 * reading ruler on and off. On a stop taller than the screen (larger text, a long
 * exercise), a step forward first scrolls to the rest of it. Keys that a
 * figure, form field or dialog handles are left to it. Each step is
 * announced to screen readers.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { currentIndex, getStops, goTo, OPEN_HELP_EVENT, OPEN_OUTLINE_EVENT, stopLabel, TOGGLE_READ_EVENT } from "./deck";
import { readPrefs, savePrefs } from "./prefs";

/** Elements that use these keys themselves. */
const OWNS_KEYS =
  "input, textarea, select, [contenteditable]:not([contenteditable=false]), [role=slider], [role=tablist], [role=radiogroup], [role=listbox], [role=menu], [role=grid], [role=dialog]";
/** Elements that Space activates. */
const SPACE_ACTIVATES = "button, a[href], summary, label, [role=button], [role=checkbox], [role=switch]";

const SHORTCUTS: [string, string[]][] = [
  ["Next slide", ["↓", "→", "Page Down", "Space"]],
  ["Previous slide", ["↑", "←", "Page Up", "Shift + Space"]],
  ["First or last slide", ["Home", "End"]],
  ["Go to a slide by number", ["G"]],
  ["Read aloud from this slide, pause or resume", ["R"]],
  ["Stop reading aloud", ["Esc"]],
  ["Switch between slides and reading view", ["V"]],
  ["Turn the reading ruler on or off", ["L"]],
  ["Show these shortcuts", ["?"]],
];

export function DeckKeys() {
  const [announcement, setAnnouncement] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);
  const last = useRef({ index: -1, at: 0 });
  const closeHelp = useCallback(() => setHelpOpen(false), []);

  useEffect(() => {
    const behavior = (): ScrollBehavior =>
      document.documentElement.getAttribute("data-reader-motion") === "reduce" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";

    const jump = (stops: HTMLElement[], i: number) => {
      const index = Math.max(0, Math.min(stops.length - 1, i));
      goTo(stops[index]);
      last.current = { index, at: Date.now() };
      setAnnouncement(stopLabel(stops, index));
    };

    const step = (stops: HTMLElement[], dir: 1 | -1) => {
      // While a smooth scroll is still running, count from where it is heading.
      const moving = Date.now() - last.current.at < 700;
      const i = moving ? last.current.index : currentIndex(stops);
      if (!moving) {
        const r = stops[i].getBoundingClientRect();
        const page = window.innerHeight * 0.85;
        if (dir > 0 && r.bottom > window.innerHeight + 8) {
          window.scrollBy({ top: Math.min(page, r.bottom - window.innerHeight), behavior: behavior() });
          return;
        }
        if (dir < 0 && r.top < -8) {
          window.scrollBy({ top: -Math.min(page, -r.top), behavior: behavior() });
          return;
        }
      }
      jump(stops, i + dir);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      // Any element, SVG included: a drawn control in a figure owns its keys too.
      const target = e.target instanceof Element ? e.target : document.body;
      if (target.closest(OWNS_KEYS)) return;
      const stops = getStops();
      if (stops.length < 2) return;

      switch (e.key) {
        case "ArrowDown":
        case "ArrowRight":
        case "PageDown":
          step(stops, 1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
        case "PageUp":
          step(stops, -1);
          break;
        case " ":
          if (target.closest(SPACE_ACTIVATES)) return;
          step(stops, e.shiftKey ? -1 : 1);
          break;
        case "Home":
          jump(stops, 0);
          break;
        case "End":
          jump(stops, stops.length - 1);
          break;
        case "g":
        case "G":
          window.dispatchEvent(new CustomEvent(OPEN_OUTLINE_EVENT, { detail: { goTo: true } }));
          break;
        case "r":
        case "R":
          window.dispatchEvent(new Event(TOGGLE_READ_EVENT));
          break;
        case "v":
        case "V": {
          // The same setting as Layout in the reading settings, so it is remembered too.
          const prefs = readPrefs();
          const view = prefs.view === "reading" ? "default" : "reading";
          savePrefs({ ...prefs, view });
          setAnnouncement(view === "reading" ? "Reading view" : "Slides");
          break;
        }
        case "l":
        case "L": {
          const prefs = readPrefs();
          const ruler = prefs.ruler === "on" ? "default" : "on";
          savePrefs({ ...prefs, ruler });
          setAnnouncement(ruler === "on" ? "Reading ruler on" : "Reading ruler off");
          break;
        }
        case "?":
          setHelpOpen(true);
          break;
        default:
          return;
      }
      e.preventDefault();
    };

    const onHelp = () => setHelpOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_HELP_EVENT, onHelp);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_HELP_EVENT, onHelp);
    };
  }, []);

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>
      {helpOpen ? <ShortcutHelp onClose={closeHelp} /> : null}
    </>
  );
}

function ShortcutHelp({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const returnTo = document.activeElement as HTMLElement | null;
    dialog.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "?") {
        e.preventDefault();
        onClose();
      }
      // Keep Tab inside the dialog: it holds a single button.
      if (e.key === "Tab") e.preventDefault();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      returnTo?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      data-reader-chrome
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/25 p-4"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="deck-help-title"
        className="w-[min(30rem,100%)] border border-[var(--rule)] bg-[var(--paper)] p-6 text-[var(--ink-2)] shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="deck-help-title" className="text-[1.125rem] font-semibold text-[var(--ink)]">
            Keyboard shortcuts
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close keyboard shortcuts"
            className="-mr-1 p-1 text-[var(--ink-3)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <dl className="flex flex-col text-[0.9375rem]">
          {SHORTCUTS.map(([action, keys]) => (
            <div key={action} className="flex items-baseline justify-between gap-4 border-t border-[var(--rule)] py-2.5">
              <dt>{action}</dt>
              <dd className="flex flex-wrap justify-end gap-1.5">
                {keys.map((k) => (
                  <kbd
                    key={k}
                    className="min-w-[1.75rem] border border-[var(--rule)] bg-[var(--signal-tint,transparent)] px-1.5 py-0.5 text-center font-[inherit] text-[0.8125rem] text-[var(--ink)]"
                  >
                    {k}
                  </kbd>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[0.875rem] text-[var(--ink-3)]">
          On a slide taller than the screen, a step forward first shows the rest of it. When a figure has focus,
          its own arrow keys move its controls.
        </p>
      </div>
    </div>
  );
}
