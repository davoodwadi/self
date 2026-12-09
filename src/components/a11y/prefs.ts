/**
 * Reader preferences: what a student can change about how every course reads.
 *
 * Each choice is saved in localStorage and set on <html> as a
 * `data-reader-<key>` attribute, which a11y.css turns into styles. Only
 * choices that differ from the default are saved. Theme, contrast and motion
 * default to the computer's own setting, so a student who runs their laptop
 * in dark mode or high contrast gets it here without opening the panel.
 */

export const READER_OPTIONS = {
  view: {
    legend: "Layout",
    options: [
      ["default", "Slides"],
      ["reading", "Reading view"],
    ],
  },
  size: {
    legend: "Text size",
    options: [
      ["default", "Default"],
      ["larger", "Larger"],
      ["largest", "Largest"],
    ],
  },
  font: {
    legend: "Typeface",
    options: [
      ["default", "Course"],
      ["readable", "Hyperlegible"],
    ],
  },
  spacing: {
    legend: "Spacing",
    options: [
      ["default", "Default"],
      ["wide", "Wider"],
    ],
  },
  contrast: {
    legend: "Contrast",
    options: [
      ["default", "As system"],
      ["high", "High"],
    ],
  },
  theme: {
    legend: "Theme",
    options: [
      ["default", "As system"],
      ["light", "Light"],
      ["dark", "Dark"],
    ],
  },
  vision: {
    legend: "Colour vision",
    options: [
      ["default", "Standard"],
      ["cvd", "Red-green safe"],
    ],
  },
  ruler: {
    legend: "Reading ruler",
    options: [
      ["default", "Off"],
      ["on", "On"],
    ],
  },
  motion: {
    legend: "Motion",
    options: [
      ["default", "As system"],
      ["reduce", "Reduced"],
    ],
  },
} as const;

export type ReaderKey = keyof typeof READER_OPTIONS;
export type ReaderPrefs = { [K in ReaderKey]: (typeof READER_OPTIONS)[K]["options"][number][0] };

export const READER_KEYS = Object.keys(READER_OPTIONS) as ReaderKey[];
export const DEFAULT_PREFS = Object.fromEntries(READER_KEYS.map((k) => [k, "default"])) as ReaderPrefs;

export const STORAGE_KEY = "reader-prefs";
/** Fired on window after a change, so layout code (FitSlides) can re-measure. */
export const PREFS_EVENT = "reader-prefs-change";

const isValid = (key: string, value: unknown): value is string =>
  key in READER_OPTIONS &&
  READER_OPTIONS[key as ReaderKey].options.some(([v]) => v === value);

export function readPrefs(): ReaderPrefs {
  const prefs = { ...DEFAULT_PREFS };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    for (const key of READER_KEYS) {
      if (isValid(key, saved[key])) (prefs as Record<string, string>)[key] = saved[key];
    }
  } catch {
    // Storage blocked or corrupted: fall back to the defaults.
  }
  return prefs;
}

/**
 * Settings whose default follows the computer: the media query, and the value
 * it stands for while it matches. Motion follows the system in CSS instead.
 */
export const FROM_SYSTEM: Partial<Record<ReaderKey, readonly [string, string]>> = {
  theme: ["(prefers-color-scheme: dark)", "dark"],
  contrast: ["(prefers-contrast: more)", "high"],
};

/** Sets each choice on <html>, with a default that follows the computer resolved to its value. */
export function applyPrefs(prefs: ReaderPrefs) {
  const root = document.documentElement;
  for (const key of READER_KEYS) {
    let value: string = prefs[key];
    const system = FROM_SYSTEM[key];
    if (value === "default" && system && window.matchMedia(system[0]).matches) value = system[1];
    if (value === "default") root.removeAttribute(`data-reader-${key}`);
    else root.setAttribute(`data-reader-${key}`, value);
  }
}

export function savePrefs(prefs: ReaderPrefs) {
  const changed = Object.fromEntries(READER_KEYS.filter((k) => prefs[k] !== "default").map((k) => [k, prefs[k]]));
  try {
    if (Object.keys(changed).length === 0) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(changed));
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  applyPrefs(prefs);
  window.dispatchEvent(new Event(PREFS_EVENT));
}

/**
 * Runs inline as the first thing in <body>, before any slide paints, so a
 * saved choice never flashes the default look first. Kept in plain ES5 and
 * validated against the option list.
 */
export const PREFS_BOOT_SCRIPT = `(function(){try{var o=${JSON.stringify(
  Object.fromEntries(READER_KEYS.map((k) => [k, READER_OPTIONS[k].options.map(([v]) => v)])),
)},s=${JSON.stringify(FROM_SYSTEM)},p=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||"{}"),d=document.documentElement;for(var k in o){var v=p[k]&&o[k].indexOf(p[k])>-1?p[k]:"default";if(v==="default"&&s[k]&&window.matchMedia&&window.matchMedia(s[k][0]).matches)v=s[k][1];if(v!=="default")d.setAttribute("data-reader-"+k,v)}}catch(e){}})();`;
