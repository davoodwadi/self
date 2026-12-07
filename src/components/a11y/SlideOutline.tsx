"use client";

/**
 * SlideOutline: the slide list button beside the reading settings button.
 * It opens a list of every stop in the deck, named by its heading, with the
 * current one marked, and a field to jump to a slide by number (the G key
 * opens it there). Shown only on pages that hold a deck.
 */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { List, X } from "lucide-react";
import { currentIndex, getStops, goTo, OPEN_OUTLINE_EVENT, slideNumbers, stopTitle } from "./deck";

/** `number` is the slide number, or null for a quiz or exercise screen. */
type Entry = { title: string; el: HTMLElement; number: number | null };

export function SlideOutline() {
  const pathname = usePathname();
  const [hasDeck, setHasDeck] = useState(false);
  const [open, setOpen] = useState<false | "list" | "number">(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [current, setCurrent] = useState(0);
  const [number, setNumber] = useState("");
  const panelId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  // Decks render with the page, so look again after each navigation.
  useEffect(() => {
    const t = window.setTimeout(() => setHasDeck(getStops().length > 1), 100);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const show = useCallback((mode: "list" | "number") => {
    const stops = getStops();
    if (stops.length < 2) return;
    returnTo.current = document.activeElement as HTMLElement | null;
    const numbers = slideNumbers(stops);
    setEntries(stops.map((el, i) => ({ el, title: stopTitle(el, i), number: numbers[i] })));
    setCurrent(currentIndex(stops));
    setNumber("");
    setOpen(mode);
  }, []);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) (returnTo.current ?? toggle.current)?.focus({ preventScroll: true });
  }, []);

  const jump = (i: number) => {
    const target = entries[i]?.el;
    setOpen(false);
    if (target) goTo(target);
  };

  useEffect(() => {
    const onOpen = (e: Event) => show((e as CustomEvent).detail?.goTo ? "number" : "list");
    window.addEventListener(OPEN_OUTLINE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_OUTLINE_EVENT, onOpen);
  }, [show]);

  // Focus the number field or the current slide on open. Escape or a click outside closes.
  useEffect(() => {
    if (!open) return;
    const root = panel.current;
    if (open === "number") root?.querySelector<HTMLInputElement>("input")?.focus();
    else {
      const item = root?.querySelector<HTMLElement>("[aria-current=true]");
      item?.scrollIntoView({ block: "center" });
      item?.focus();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!root?.contains(t) && !toggle.current?.contains(t)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  if (!hasDeck) return null;
  const slideCount = entries.filter((e) => e.number !== null).length;
  const wanted = Number(number);
  const valid = Number.isInteger(wanted) && wanted >= 1 && wanted <= slideCount;

  return (
    <div className="relative">
      {open ? (
        <div
          ref={panel}
          id={panelId}
          role="dialog"
          aria-label="Slides"
          className="absolute bottom-full right-0 mb-3 flex w-[min(24rem,calc(100vw-2rem))] max-h-[calc(100svh-6rem)] flex-col border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-2)] shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
        >
          <div className="flex items-center justify-between px-5 pt-4 pb-3">
            <h2 className="text-[1.0625rem] font-semibold text-[var(--ink)]">Slides</h2>
            <button
              type="button"
              onClick={() => close(true)}
              aria-label="Close slide list"
              className="-mr-1 p-1 text-[var(--ink-3)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <form
            className="flex items-center gap-2 border-b border-[var(--rule)] px-5 pb-4 text-[0.9375rem]"
            onSubmit={(e) => {
              e.preventDefault();
              if (valid) jump(entries.findIndex((entry) => entry.number === wanted));
            }}
          >
            <label htmlFor={`${panelId}-n`} className="text-[var(--ink-3)]">
              Go to slide
            </label>
            <input
              id={`${panelId}-n`}
              type="number"
              inputMode="numeric"
              min={1}
              max={slideCount}
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="w-16 border border-[var(--rule)] bg-transparent px-2 py-1 text-[var(--ink)]"
            />
            <span className="text-[var(--ink-3)]">of {slideCount}</span>
            <button
              type="submit"
              disabled={!valid}
              className="ml-auto text-[var(--signal)] underline-offset-4 enabled:hover:underline disabled:opacity-40"
            >
              Go
            </button>
          </form>

          <ol className="overflow-y-auto py-2 text-[0.9375rem]">
            {entries.map((entry, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-current={i === current ? "true" : undefined}
                  className="flex w-full items-baseline gap-3 px-5 py-1.5 text-left hover:bg-[var(--signal-tint)] aria-[current=true]:text-[var(--signal)] aria-[current=true]:font-semibold"
                >
                  <span className="w-6 shrink-0 text-right tabular-nums text-[var(--ink-3)]">{entry.number}</span>
                  {entry.number === null ? (
                    <span className="text-[var(--ink-3)]">Exercise: {entry.title}</span>
                  ) : (
                    <span>{entry.title}</span>
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <button
        ref={toggle}
        type="button"
        onClick={() => (open ? close(false) : show("list"))}
        aria-expanded={!!open}
        aria-controls={open ? panelId : undefined}
        aria-label="Slide list"
        title="Slide list (G)"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-2)] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-colors hover:border-[var(--signal)] hover:text-[var(--signal)]"
      >
        <List className="h-5 w-5" aria-hidden />
      </button>
    </div>
  );
}
