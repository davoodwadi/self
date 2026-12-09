"use client";

/**
 * SkipLink: the first thing Tab reaches on every course page. It stays out of
 * sight until it has focus, then takes a keyboard user past the header and
 * navigation: to the slide in view, to the reading view text, or on a page
 * without a deck to its main content.
 */

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { currentIndex, getStops, goTo } from "./deck";
import { PREFS_EVENT } from "./prefs";

/** Where the link leads on this page, and what it says. */
function target(): { label: string; go: () => void } | null {
  const stops = getStops();
  if (stops.length > 1) {
    const reading = !!document.querySelector("[data-reading-view]");
    return {
      label: reading ? "Skip to the text" : "Skip to slides",
      go: () => goTo(getStops()[currentIndex()] ?? stops[0]),
    };
  }
  const el = document.querySelector<HTMLElement>("main, h1");
  if (!el) return null;
  return {
    label: "Skip to content",
    go: () => {
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "start" });
    },
  };
}

export function SkipLink() {
  const pathname = usePathname();
  const [label, setLabel] = useState("Skip to content");

  // The label follows the page: a deck, reading view, or neither.
  useEffect(() => {
    const read = () => setLabel(target()?.label ?? "Skip to content");
    const t = window.setTimeout(read, 150);
    window.addEventListener(PREFS_EVENT, read);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(PREFS_EVENT, read);
    };
  }, [pathname]);

  return (
    <a
      href="#"
      data-skip-link
      onFocus={() => setLabel(target()?.label ?? "Skip to content")}
      onClick={(e) => {
        e.preventDefault();
        target()?.go();
      }}
      className="fixed left-4 top-4 z-[70] -translate-y-[calc(100%+2rem)] whitespace-nowrap rounded-full border border-[var(--rule)] bg-[var(--paper)] px-5 py-3 text-[1rem] font-semibold text-[var(--ink)] shadow-[0_2px_8px_rgba(0,0,0,0.12)] focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--signal)]"
    >
      {label}
    </a>
  );
}
