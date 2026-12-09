"use client";

/**
 * SystemPrefs: when a student switches their computer to dark mode or high
 * contrast with a course open, a setting left on "As system" follows at once.
 */

import { useEffect } from "react";
import { FROM_SYSTEM, PREFS_EVENT, applyPrefs, readPrefs } from "./prefs";

export function SystemPrefs() {
  useEffect(() => {
    const queries = Object.values(FROM_SYSTEM).map(([query]) => window.matchMedia(query));
    const onChange = () => {
      applyPrefs(readPrefs());
      window.dispatchEvent(new Event(PREFS_EVENT));
    };
    queries.forEach((q) => q.addEventListener("change", onChange));
    return () => queries.forEach((q) => q.removeEventListener("change", onChange));
  }, []);
  return null;
}
