/**
 * Deck helpers shared by the keyboard controls and the slide list. A stop is
 * every screen a student reads in turn: each slide (`data-slide`) and each
 * quiz or exercise screen that follows one (`data-deck-stop`).
 */

export const STOP_SELECTOR = "[data-slide], [data-deck-stop]";
/** Window events that open the slide list (optionally at the number field) and the shortcut help. */
export const OPEN_OUTLINE_EVENT = "deck-open-outline";
export const OPEN_HELP_EVENT = "deck-open-help";
/** Starts read aloud at the current stop, or pauses and resumes it. */
export const TOGGLE_READ_EVENT = "deck-toggle-read";
/** Fired after a keyboard or slide-list jump, with the new stop as `detail`. */
export const DECK_JUMP_EVENT = "deck-jump";

/** In reading view the stops are the sections of the reading article. */
export const READING_STOP = "[data-reading-stop]";

export function getStops() {
  const view = document.querySelector("[data-reading-view]");
  if (view) return [...view.querySelectorAll<HTMLElement>(READING_STOP)];
  return [...document.querySelectorAll<HTMLElement>(STOP_SELECTOR)].filter(
    // A stop nested in another (a slide inside an exercise screen) is not its own stop.
    (el) => !el.parentElement?.closest(STOP_SELECTOR),
  );
}

/** The deck's own slides and exercise screens, also while reading view hides them. */
export const getDeckStops = () =>
  [...document.querySelectorAll<HTMLElement>(STOP_SELECTOR)].filter(
    (el) => !el.parentElement?.closest(STOP_SELECTOR),
  );

/** Quiz and exercise screens. Slides are every other stop. */
export const isExercise = (stop: HTMLElement) =>
  stop.hasAttribute("data-deck-stop") ||
  stop.hasAttribute("data-exercise") ||
  stop.getAttribute("aria-label") === "Exercise";

/** Each stop's slide number, matching the deck's own folios, or null for an exercise. */
export function slideNumbers(stops: HTMLElement[]) {
  let n = 0;
  return stops.map((s) => (isExercise(s) ? null : ++n));
}

/** How a stop is announced and listed: "Slide 9 of 26: Title" or "Exercise: Prompt". */
export function stopLabel(stops: HTMLElement[], i: number) {
  const numbers = slideNumbers(stops);
  const total = numbers.filter((n) => n !== null).length;
  const title = stopTitle(stops[i], i);
  return numbers[i] === null ? `Exercise: ${title}` : `Slide ${numbers[i]} of ${total}: ${title}`;
}

/** The stop that holds the reading line, a third of the way down the screen. */
export function currentIndex(stops = getStops()) {
  const line = window.innerHeight * 0.35;
  let at = 0;
  stops.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= line) at = i;
  });
  return at;
}

const reduceMotion = () =>
  document.documentElement.getAttribute("data-reader-motion") === "reduce" ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scrolls to a stop and moves keyboard focus there, so Tab carries on from it.
 * A student's jump is announced with DECK_JUMP_EVENT. Read aloud turning the
 * page itself passes `quiet`.
 */
export function goTo(stop: HTMLElement, { quiet = false } = {}) {
  stop.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
  if (!stop.hasAttribute("tabindex")) stop.setAttribute("tabindex", "-1");
  stop.focus({ preventScroll: true });
  if (!quiet) window.dispatchEvent(new CustomEvent(DECK_JUMP_EVENT, { detail: stop }));
}

/** A stop's name: its first heading, else its first line of text. */
export function stopTitle(stop: HTMLElement, index: number) {
  const pick = (sel: string) =>
    [...stop.querySelectorAll<HTMLElement>(sel)].find(
      (el) => !el.closest("svg, [aria-hidden=true]") && el.innerText.trim(),
    );
  const el = pick("h1, h2, h3") ?? pick("p, legend, h4");
  const text = el?.innerText.replace(/\s+/g, " ").trim() ?? "";
  if (!text) return isExercise(stop) ? "Exercise" : `Slide ${index + 1}`;
  return text.length > 90 ? `${text.slice(0, 88).trimEnd()}…` : text;
}
