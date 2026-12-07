"use client";

/**
 * ReadAloud: reads the deck aloud with the browser's own speech voices,
 * starting at the slide in view and turning the pages as it goes.
 *
 * It reads the slide's visible text, block by block, in page order:
 * headings, paragraphs, list items, quotes and table cells. Drawings
 * (`svg`, `role=img`), hidden text and the site's own buttons are skipped,
 * so what a student hears is the slide's own sentences. The block being read
 * is tinted and the word being spoken is highlighted (where the voice reports
 * its place, as the built-in voices of most systems do). Long blocks are
 * spoken in sentence-sized pieces, because some
 * browsers cut off a long utterance, and pausing cancels and later repeats
 * the current piece, because pause and resume are unreliable across browsers.
 *
 * The button shows on every deck. Where the browser has no speech voice (some
 * systems ship none), pressing it explains that instead of reading.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pause, Play, Square, Volume2 } from "lucide-react";
import { currentIndex, DECK_JUMP_EVENT, getStops, goTo, TOGGLE_READ_EVENT } from "./deck";
import { useHasDeck } from "./useHasDeck";
import { READ_BLOCK_EVENT } from "./ReadingRuler";

const BLOCKS = "h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption, dt, dd, th, td, legend";
const SKIP = "svg, [role=img], [data-figure], [aria-hidden=true], [data-reader-chrome], .sr-only";
/** Speeds, in the order the speed button steps through them. */
const RATES = [1, 1.25, 1.5, 0.75];
const RATE_KEY = "read-aloud-rate";
const CHUNK = 220;

type Status = "idle" | "playing" | "paused";

/** The innermost visible text blocks of a stop, in page order. */
function readableBlocks(stop: HTMLElement) {
  return [...stop.querySelectorAll<HTMLElement>(BLOCKS)].filter(
    (el) =>
      !el.closest(SKIP) &&
      !el.querySelector(BLOCKS) &&
      el.getClientRects().length > 0 &&
      el.innerText.trim() !== "",
  );
}

/**
 * A block's text with runs of white space collapsed, and for each character
 * the text node and offset it came from, so a spoken word can be found on the page.
 */
type BlockText = { text: string; nodes: Text[]; offsets: number[] };

function blockText(block: HTMLElement): BlockText {
  let text = "";
  const nodes: Text[] = [];
  const offsets: number[] = [];
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (n) =>
      n instanceof Element && n !== block && (n.matches(SKIP) || !n.checkVisibility())
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const separates =
      n instanceof HTMLBRElement || (n instanceof Element && !getComputedStyle(n).display.startsWith("inline"));
    if (separates && text && !text.endsWith(" ")) {
      // A line break, or pieces laid out side by side (a number beside its
      // label), separate words though they add no space of their own.
      const last = nodes.length - 1;
      text += " ";
      nodes.push(nodes[last]);
      offsets.push(offsets[last]);
    }
    if (!(n instanceof Text)) continue;
    const raw = n.data;
    for (let i = 0; i < raw.length; i++) {
      const space = /\s/.test(raw[i]);
      if (space && (text === "" || text.endsWith(" "))) continue;
      text += space ? " " : raw[i];
      nodes.push(n);
      offsets.push(i);
    }
  }
  const end = text.trimEnd().length;
  return { text: text.slice(0, end), nodes: nodes.slice(0, end), offsets: offsets.slice(0, end) };
}

/** A block's text in sentence-sized pieces, each with where it starts in the text. */
function pieces(text: string) {
  const out: { text: string; start: number }[] = [];
  const sentence = /\S.*?(?:[.!?:](?=\s|$)|$)/g;
  for (let m = sentence.exec(text); m && m[0]; m = sentence.exec(text)) {
    const last = out[out.length - 1];
    if (last && last.text.length + m[0].length < CHUNK) {
      last.text = text.slice(last.start, m.index + m[0].length);
    } else out.push({ text: m[0], start: m.index });
  }
  return out;
}

/** Highlights the word spoken from `start` in a block, with the CSS Custom Highlight API. */
function markWord(bt: BlockText, start: number, length?: number) {
  if (!("highlights" in CSS)) return;
  let end = start + (length || (/^\S+/.exec(bt.text.slice(start))?.[0].length ?? 0));
  end = Math.min(end, bt.text.length);
  if (start >= end || !bt.nodes[start]) return;
  const range = new Range();
  range.setStart(bt.nodes[start], bt.offsets[start]);
  range.setEnd(bt.nodes[end - 1], bt.offsets[end - 1] + 1);
  CSS.highlights.set(WORD_HIGHLIGHT, new Highlight(range));
}

const WORD_HIGHLIGHT = "read-aloud-word";
const clearWord = () => {
  if ("highlights" in CSS) CSS.highlights.delete(WORD_HIGHLIGHT);
};

function pickVoice(lang: string) {
  const voices = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
  return (
    voices.find((v) => /natural|neural|premium|enhanced/i.test(v.name)) ??
    voices.find((v) => v.default) ??
    voices.find((v) => v.localService) ??
    voices[0] ??
    null
  );
}

/**
 * Whether the browser can speak the page's language. Chrome fills its voice
 * list late, so an empty list gets a moment to load before the answer is no.
 */
async function hasVoice() {
  if (!("speechSynthesis" in window)) return false;
  const lang = document.documentElement.lang || "en";
  if (pickVoice(lang)) return true;
  const synth = window.speechSynthesis;
  return new Promise<boolean>((resolve) => {
    const done = () => {
      window.clearTimeout(timer);
      synth.removeEventListener("voiceschanged", done);
      resolve(pickVoice(lang) !== null);
    };
    const timer = window.setTimeout(done, 1000);
    synth.addEventListener("voiceschanged", done);
  });
}

const reduceMotion = () =>
  document.documentElement.getAttribute("data-reader-motion") === "reduce" ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function mark(el: HTMLElement | null) {
  clearWord();
  document.querySelectorAll("[data-reading]").forEach((e) => e.removeAttribute("data-reading"));
  if (!el) return;
  el.setAttribute("data-reading", "");
  window.dispatchEvent(new CustomEvent(READ_BLOCK_EVENT, { detail: el }));
  const r = el.getBoundingClientRect();
  if (r.top < 0 || r.bottom > window.innerHeight) {
    el.scrollIntoView({ block: "center", behavior: reduceMotion() ? "auto" : "smooth" });
  }
}

export function ReadAloud() {
  const hasDeck = useHasDeck();
  const pathname = usePathname();
  const [noVoice, setNoVoice] = useState(false);
  const [status, setStatusState] = useState<Status>("idle");
  const [rate, setRateState] = useState(1);

  const statusRef = useRef<Status>("idle");
  const rateRef = useRef(1);
  const blocks = useRef<HTMLElement[]>([]);
  /** The text of the block being read, worked out once per block. */
  const current = useRef<{ block: HTMLElement; text: BlockText } | null>(null);
  const pos = useRef({ stop: 0, block: 0, piece: 0 });
  /** Bumped whenever speech is cancelled, so callbacks of old utterances do nothing. */
  const token = useRef(0);

  const setStatus = (s: Status) => {
    statusRef.current = s;
    setStatusState(s);
  };

  useEffect(() => {
    const saved = Number(localStorage.getItem(RATE_KEY));
    if (RATES.includes(saved)) {
      rateRef.current = saved;
      setRateState(saved);
    }
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices(); // starts loading the list
  }, []);

  // The note for a browser without a voice closes on Escape or a click elsewhere.
  useEffect(() => {
    if (!noVoice) return;
    const close = () => setNoVoice(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", close);
    };
  }, [noVoice]);

  /** Speaks from the current position to the end of the deck. */
  const speak = useCallback(() => {
    const synth = window.speechSynthesis;
    const mine = ++token.current;
    synth.cancel();

    const next = () => {
      if (mine !== token.current) return;
      const stops = getStops();
      let { stop, block, piece } = pos.current;
      let parts: { text: string; start: number }[] = [];
      for (;;) {
        if (block >= blocks.current.length) {
          stop += 1;
          if (stop >= stops.length) {
            mark(null);
            setStatus("idle");
            return;
          }
          blocks.current = readableBlocks(stops[stop]);
          block = 0;
          piece = 0;
          goTo(stops[stop], { quiet: true });
          continue;
        }
        const el = blocks.current[block];
        if (current.current?.block !== el) current.current = { block: el, text: blockText(el) };
        parts = pieces(current.current.text.text);
        if (piece < parts.length) break;
        block += 1;
        piece = 0;
      }
      pos.current = { stop, block, piece };
      mark(blocks.current[block]);

      const part = parts[piece];
      const bt = current.current!.text;
      const u = new SpeechSynthesisUtterance(part.text);
      u.lang = document.documentElement.lang || "en";
      u.rate = rateRef.current;
      const voice = pickVoice(u.lang);
      try {
        if (voice) u.voice = voice;
      } catch {
        // An unusable voice entry: the browser's default voice reads instead.
      }
      const advance = () => {
        if (mine !== token.current) return;
        pos.current.piece += 1;
        next();
      };
      u.onboundary = (e) => {
        if (mine === token.current && e.name === "word") markWord(bt, part.start + e.charIndex, e.charLength);
      };
      u.onend = advance;
      u.onerror = (e) => {
        if (e.error !== "interrupted" && e.error !== "canceled") advance();
      };
      synth.speak(u);
    };
    // Some browsers drop an utterance queued in the same tick as cancel().
    window.setTimeout(next, 60);
  }, []);

  const start = useCallback(
    async (stop: number) => {
      const stops = getStops();
      if (!stops[stop]) return;
      if (!(await hasVoice())) {
        setNoVoice(true);
        return;
      }
      blocks.current = readableBlocks(stops[stop]);
      pos.current = { stop, block: 0, piece: 0 };
      setStatus("playing");
      speak();
    },
    [speak],
  );

  const pause = useCallback(() => {
    token.current += 1;
    window.speechSynthesis.cancel();
    clearWord();
    setStatus("paused");
  }, []);

  const resume = useCallback(() => {
    setStatus("playing");
    speak();
  }, [speak]);

  const stop = useCallback(() => {
    token.current += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    mark(null);
    setStatus("idle");
  }, []);

  const cycleRate = () => {
    const nextRate = RATES[(RATES.indexOf(rateRef.current) + 1) % RATES.length];
    rateRef.current = nextRate;
    setRateState(nextRate);
    try {
      localStorage.setItem(RATE_KEY, String(nextRate));
    } catch {
      // Storage blocked: the speed still applies for this page view.
    }
    if (statusRef.current === "playing") speak();
  };

  // The R key and keyboard jumps arrive as window events. Escape stops.
  useEffect(() => {
    const onToggle = () => {
      if (statusRef.current === "idle") start(currentIndex());
      else if (statusRef.current === "playing") pause();
      else resume();
    };
    const onJump = (e: Event) => {
      if (statusRef.current === "idle") return;
      const i = getStops().indexOf((e as CustomEvent<HTMLElement>).detail);
      if (i >= 0) start(i);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && statusRef.current !== "idle") stop();
    };
    window.addEventListener(TOGGLE_READ_EVENT, onToggle);
    window.addEventListener(DECK_JUMP_EVENT, onJump);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(TOGGLE_READ_EVENT, onToggle);
      window.removeEventListener(DECK_JUMP_EVENT, onJump);
      document.removeEventListener("keydown", onKey);
    };
  }, [start, pause, resume, stop]);

  // Leaving the page (a client-side navigation keeps the window) stops the voice.
  useEffect(() => stop, [pathname, stop]);

  if (!hasDeck) return null;

  const round =
    "flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-2)] shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-colors hover:border-[var(--signal)] hover:text-[var(--signal)]";

  if (status === "idle") {
    return (
      <div className="relative">
        {noVoice ? (
          <p
            role="status"
            className="absolute bottom-full right-0 mb-3 w-[min(17rem,calc(100vw-2rem))] border border-[var(--rule)] bg-[var(--paper)] p-4 text-[0.875rem] leading-snug text-[var(--ink-2)] shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
          >
            This browser has no speech voice installed, so it cannot read aloud. Voices come built in on macOS,
            Windows, ChromeOS, Android and iOS.
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => start(currentIndex())}
          data-read-aloud
          aria-label="Read aloud from this slide"
          title="Read aloud (R)"
          className={round}
        >
          <Volume2 className="h-5 w-5" aria-hidden />
        </button>
      </div>
    );
  }

  const control = "flex h-9 min-w-9 items-center justify-center rounded-full px-2 hover:text-[var(--signal)]";
  return (
    <div
      data-read-aloud
      role="group"
      aria-label="Read aloud"
      className="flex h-11 items-center gap-0.5 rounded-full border border-[var(--signal)] bg-[var(--paper)] px-1 text-[var(--ink-2)] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
    >
      <button
        type="button"
        onClick={status === "playing" ? pause : resume}
        aria-label={status === "playing" ? "Pause reading" : "Resume reading"}
        className={control}
      >
        {status === "playing" ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
      </button>
      <button
        type="button"
        onClick={cycleRate}
        aria-label={`Reading speed ${rate} times. Change speed`}
        className={`${control} text-[0.875rem] tabular-nums`}
      >
        {rate}×
      </button>
      <button type="button" onClick={stop} aria-label="Stop reading" className={control}>
        <Square className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  );
}
