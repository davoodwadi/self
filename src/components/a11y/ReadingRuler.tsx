"use client";

/**
 * ReadingRuler: a clear band a few lines tall, with the page above and below
 * it dimmed, to keep the eye on the lines being read. It follows the mouse.
 * Without one (keyboard, touch), it rests a third of the way down the screen
 * and the text scrolls through it. While read aloud runs, it moves to the
 * paragraph being read. Chosen under "Reading ruler" in the reading settings.
 */

import { useEffect, useState } from "react";
import { PREFS_EVENT } from "./prefs";

/** Fired by read aloud with the block it starts reading. */
export const READ_BLOCK_EVENT = "read-aloud-block";

const isOn = () => document.documentElement.getAttribute("data-reader-ruler") === "on";

export function ReadingRuler() {
  const [on, setOn] = useState(false);
  const [y, setY] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setOn(isOn());
    sync();
    window.addEventListener(PREFS_EVENT, sync);
    return () => window.removeEventListener(PREFS_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!on) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setY(e.clientY);
    };
    // A paragraph read aloud sits in the band. Read aloud keeps it on screen.
    const onBlock = (e: Event) => {
      const el = (e as CustomEvent<HTMLElement>).detail;
      requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        setY(r.top + Math.min(r.height, window.innerHeight * 0.3) / 2);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener(READ_BLOCK_EVENT, onBlock);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener(READ_BLOCK_EVENT, onBlock);
    };
  }, [on]);

  if (!on) return null;

  const centre = y === null ? "35vh" : `${y}px`;
  return (
    <div data-reading-ruler aria-hidden className="pointer-events-none fixed inset-0 z-[55]">
      <div className="reading-ruler-shade absolute inset-x-0 top-0" style={{ height: `max(0px, calc(${centre} - 3rem))` }} />
      <div className="reading-ruler-shade absolute inset-x-0 bottom-0" style={{ top: `calc(${centre} + 3rem)` }} />
    </div>
  );
}
