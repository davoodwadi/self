"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getDeckStops } from "./deck";

/** True on pages that hold a deck. Decks render with the page, so it looks again after each navigation. */
export function useHasDeck() {
  const pathname = usePathname();
  const [hasDeck, setHasDeck] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setHasDeck(getDeckStops().length > 1), 100);
    return () => window.clearTimeout(t);
  }, [pathname]);
  return hasDeck;
}
