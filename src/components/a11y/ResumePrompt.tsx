"use client";

/**
 * ResumePrompt: each deck remembers the last slide a student reached, and on
 * their next visit offers to continue from it. This helps students who study
 * in short sittings. The place is kept only in the student's own browser.
 *
 * The offer shows when a student opens a deck at its start and their saved
 * place is a few slides in. It goes away once they continue, close it or
 * move on through the deck themselves.
 */

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { currentIndex, getStops, goTo, isExercise, slideNumbers } from "./deck";

const KEY = "deck-places";
const KEEP = 60;
/** Places nearer the start than this are not worth an offer. */
const MIN_STOP = 2;

type Places = Record<string, { i: number; t: number }>;

function load(): Places {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Places;
  } catch {
    return {};
  }
}

function save(path: string, i: number) {
  try {
    const places = load();
    places[path] = { i, t: Date.now() };
    // Keep the most recent decks only.
    const recent = Object.entries(places)
      .sort((a, b) => b[1].t - a[1].t)
      .slice(0, KEEP);
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(recent)));
  } catch {
    // Storage blocked: nothing is remembered.
  }
}

export function ResumePrompt() {
  const pathname = usePathname();
  const [offer, setOffer] = useState<{ index: number; label: string } | null>(null);
  /** Nothing is saved until the saved place has been read, so a scroll on load cannot overwrite it. */
  const ready = useRef(false);
  const offered = useRef(false);

  // Offer the saved place, once the deck is on the page.
  useEffect(() => {
    ready.current = false;
    offered.current = false;
    const t = window.setTimeout(() => {
      ready.current = true;
      const stops = getStops();
      const saved = load()[pathname];
      if (stops.length < 2 || !saved || saved.i < MIN_STOP || saved.i >= stops.length) return;
      if (window.location.hash || currentIndex(stops) !== 0) return;
      const n = slideNumbers(stops)[saved.i];
      const label = isExercise(stops[saved.i]) || n === null ? "the exercise you reached" : `slide ${n}`;
      offered.current = true;
      setOffer({ index: saved.i, label });
    }, 400);
    return () => {
      window.clearTimeout(t);
      setOffer(null);
    };
  }, [pathname]);

  // Remember the place as the student reads. Moving on also retires the offer.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!ready.current) return;
        // Mid-switch to or from reading view, neither layout is settled.
        const reading = document.documentElement.getAttribute("data-reader-view") === "reading";
        if (reading !== !!document.querySelector("[data-reading-view]")) return;
        const stops = getStops();
        if (stops.length < 2) return;
        const i = currentIndex(stops);
        if (i > 0) {
          offered.current = false;
          setOffer(null);
        }
        // While the offer stands, the start of the deck does not replace the saved place.
        if (i === 0 && offered.current) return;
        save(pathname, i);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (!offer) return null;

  return (
    <div
      role="status"
      className="absolute bottom-full right-0 mb-3 flex h-11 whitespace-nowrap items-center gap-1 rounded-full border border-[var(--rule)] bg-[var(--paper)] pl-4 pr-1 text-[0.9375rem] text-[var(--ink-2)] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
    >
      <button
        type="button"
        onClick={() => {
          const stop = getStops()[offer.index];
          setOffer(null);
          if (stop) goTo(stop);
        }}
        className="text-[var(--signal)] underline-offset-4 hover:underline"
      >
        Continue from {offer.label}
      </button>
      <button
        type="button"
        onClick={() => setOffer(null)}
        aria-label="Start from the beginning"
        title="Start from the beginning"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-3)] hover:text-[var(--ink)]"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
