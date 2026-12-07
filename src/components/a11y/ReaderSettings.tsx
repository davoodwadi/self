"use client";

/**
 * ReaderSettings: the reading settings button in the lower right corner of
 * every course page and the panel it opens. Each setting is a group of native radio buttons, so
 * arrow keys, Tab and screen readers work as they do in any form.
 */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Accessibility, X } from "lucide-react";
import {
  DEFAULT_PREFS,
  PREFS_EVENT,
  READER_KEYS,
  READER_OPTIONS,
  readPrefs,
  savePrefs,
  type ReaderKey,
  type ReaderPrefs,
} from "./prefs";
import { OPEN_HELP_EVENT } from "./deck";

export function ReaderSettings() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<ReaderPrefs>(DEFAULT_PREFS);
  const panelId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Read saved choices after hydration (the boot script has already applied
  // them), and again when another control changes one (reading view's exits).
  useEffect(() => {
    const sync = () => setPrefs(readPrefs());
    sync();
    window.addEventListener(PREFS_EVENT, sync);
    return () => window.removeEventListener(PREFS_EVENT, sync);
  }, []);

  const update = (next: ReaderPrefs) => {
    setPrefs(next);
    savePrefs(next);
  };

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggle.current?.focus();
  }, []);

  // Move focus into the panel on open. Escape or a click outside closes it.
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLInputElement>("input:checked")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !toggle.current?.contains(t)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  const changed = READER_KEYS.some((k) => prefs[k] !== "default");

  return (
    <div className="relative">
      {open ? (
        <div
          ref={panel}
          id={panelId}
          role="dialog"
          aria-label="Reading settings"
          className="absolute bottom-full right-0 mb-3 w-[min(20rem,calc(100vw-2rem))] max-h-[calc(100svh-6rem)] overflow-y-auto border border-[var(--rule)] bg-[var(--paper)] p-5 text-[var(--ink-2)] shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[1.0625rem] font-semibold text-[var(--ink)]">Reading settings</h2>
            <button
              type="button"
              onClick={() => close(true)}
              aria-label="Close reading settings"
              className="-mr-1 p-1 text-[var(--ink-3)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {READER_KEYS.map((key) => (
              <OptionGroup
                key={key}
                name={key}
                value={prefs[key]}
                onChange={(v) => update({ ...prefs, [key]: v } as ReaderPrefs)}
              />
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--rule)] pt-4 text-[0.9375rem]">
            <button
              type="button"
              onClick={() => {
                close(false);
                window.print();
              }}
              className="text-[var(--signal)] underline-offset-4 hover:underline"
            >
              Print these slides
            </button>
            <button
              type="button"
              onClick={() => {
                close(false);
                window.dispatchEvent(new Event(OPEN_HELP_EVENT));
              }}
              className="text-[var(--signal)] underline-offset-4 hover:underline"
            >
              Shortcuts
            </button>
            <button
              type="button"
              disabled={!changed}
              onClick={() => update(DEFAULT_PREFS)}
              className="text-[var(--ink-3)] underline-offset-4 enabled:hover:text-[var(--ink)] enabled:hover:underline disabled:opacity-40"
            >
              Reset
            </button>
          </div>
          <Link
            href="/courses/accessibility"
            className="mt-3 block text-[0.9375rem] text-[var(--signal)] underline-offset-4 hover:underline"
          >
            About these tools
          </Link>
        </div>
      ) : null}

      <button
        ref={toggle}
        type="button"
        onClick={() => (open ? close(false) : setOpen(true))}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label="Reading settings"
        title="Reading settings"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-2)] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-colors hover:border-[var(--signal)] hover:text-[var(--signal)]"
      >
        <Accessibility className="h-5 w-5" aria-hidden />
      </button>
    </div>
  );
}

function OptionGroup({
  name,
  value,
  onChange,
}: {
  name: ReaderKey;
  value: string;
  onChange: (value: string) => void;
}) {
  const { legend, options } = READER_OPTIONS[name];
  return (
    <fieldset>
      <legend className="mb-1.5 text-[0.875rem] text-[var(--ink-3)]">{legend}</legend>
      <div className="flex border border-[var(--rule)]">
        {options.map(([v, label]) => (
          <label
            key={v}
            className="relative flex-1 cursor-pointer border-l border-[var(--rule)] first:border-l-0 has-[:checked]:bg-[var(--signal)] has-[:checked]:text-[var(--paper)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--signal)]"
          >
            <input
              type="radio"
              name={`reader-${name}`}
              value={v}
              checked={value === v}
              onChange={() => onChange(v)}
              className="sr-only"
            />
            <span className="block px-2 py-1.5 text-center text-[0.875rem]">{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
