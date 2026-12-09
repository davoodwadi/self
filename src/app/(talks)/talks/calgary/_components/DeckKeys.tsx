"use client";

import { useEffect, useState } from "react";

/** Consecutive slides that belong together (e.g. one paper); the navigator leaves a gap between groups. */
export type DeckSection = { label: string; ids: string[] };

type Entry = { id: string; title: string; gap: boolean };

/** Jump to a slide with no scroll animation. */
function jump(el: Element | null | undefined) {
  el?.scrollIntoView({ behavior: "instant", block: "start" });
}

/**
 * Arrow keys, Page Up/Down and Space step slide by slide. On the right, one tick per slide,
 * grouped by section. Hovering a tick shows only that slide's number and short title beside it,
 * so the pointer shows exactly which slide a click opens. Nothing animates.
 */
export default function DeckKeys({ sections }: { sections?: DeckSection[] }) {
  const [progress, setProgress] = useState(0);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const slides = () => [
      ...document.querySelectorAll<HTMLElement>("[data-slide]"),
    ];
    const index = () => {
      const mid = window.innerHeight / 2;
      const at = slides().findIndex((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      return at === -1 ? 0 : at;
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setCurrent(index());
    };

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
        return;
      if (target?.tagName === "BUTTON" && e.key === " ") return;
      const next = ["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key);
      const prev = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key);
      if (!next && !prev) return;
      e.preventDefault();
      const list = slides();
      jump(
        list[Math.max(0, Math.min(list.length - 1, index() + (next ? 1 : -1)))],
      );
    };

    // A timer, not an animation frame: hidden tabs pause animation frames, which left the list empty there.
    const timer = setTimeout(() => {
      const firsts = new Set((sections ?? []).map((s) => s.ids[0]));
      setEntries(
        slides().map((s, i) => ({
          id: s.id,
          title:
            s
              .querySelector("h1, h2")
              ?.textContent?.replace(/\s+/g, " ")
              .trim() ?? "",
          gap: i > 0 && firsts.has(s.id),
        })),
      );
      onScroll();
    }, 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [sections]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-px bg-[var(--rule)]">
        <div
          className="h-full bg-[var(--ink)]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      {entries.length > 1 ? (
        <nav
          aria-label="Slides"
          className="fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 md:block"
        >
          <ol className="flex flex-col items-end py-2 pl-2 pr-3">
            {entries.map((e, i) => {
              const on = i === current;
              return (
                <li key={e.id} className={e.gap ? "mt-2.5" : undefined}>
                  <button
                    type="button"
                    onClick={() => jump(document.getElementById(e.id))}
                    aria-label={`Slide ${i + 1}: ${e.title}`}
                    aria-current={on ? "step" : undefined}
                    className="group/row relative flex h-[22px] items-center justify-end"
                  >
                    {/* Only the hovered tick shows its slide, as a small label beside it. */}
                    <span className="pointer-events-none absolute right-full mr-1 hidden max-w-[16rem] truncate whitespace-nowrap bg-[var(--paper)] px-1.5 py-0.5 text-[12px] leading-tight text-[var(--ink)] shadow-[0_0_0_1px_var(--rule)] group-hover/row:block group-focus-visible/row:block">
                      <span className="mr-1.5 tabular-nums text-[var(--ink-3)]">
                        {i + 1}
                      </span>
                      {e.title}
                    </span>
                    <span
                      className={
                        "block h-[2px] " +
                        (on
                          ? "w-5 bg-[var(--ink)]"
                          : "w-2.5 bg-[var(--rule-2)] group-hover/row:w-5 group-hover/row:bg-[var(--ink-3)]")
                      }
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      ) : null}
    </>
  );
}
