"use client";

/**
 * ReadingView: the deck as one plain column of text, for students who zoom
 * far in, use a screen magnifier, read on a phone or find slide layouts
 * tiring. Each slide becomes a section: its heading, then its text in page
 * order, with figures left out. Exercises stay in the slide layout, so each
 * one gets a short entry with a button that opens it there.
 *
 * The article is built from the slides already on the page, so the course
 * markdown stays the only source of the text. It replaces the slides while
 * the "Reading view" layout is chosen in the reading settings, and the slide
 * list, keyboard keys, read aloud and print all work on it, because getStops
 * returns its sections. Switching either way keeps the student's place.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { currentIndex, getDeckStops, getStops, goTo, slideNumbers, stopTitle } from "./deck";
import { PREFS_EVENT, readPrefs, savePrefs } from "./prefs";

const BLOCKS = "h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption, dt, dd, th, td";
/** Figures and their controls: an interactive figure's labels mean nothing without its drawing. */
const SKIP =
  "svg, img, video, canvas, [role=img], [data-figure], .figure-well, [role=group], [aria-hidden=true], [data-reader-chrome], .sr-only, label, button, input, select, textarea, [role=button], [role=slider]";
const INLINE = new Set(["strong", "b", "em", "i", "code", "sub", "sup", "a", "abbr", "mark", "u", "s"]);
const TABLE = new Set(["table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption"]);

type Item =
  | { kind: "text"; tag: "p" | "h3" | "h4" | "blockquote"; html: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "table"; html: string };

type Section =
  | { kind: "slide"; number: number; title: string; items: Item[] }
  | { kind: "exercise"; title: string };

const isReading = () => document.documentElement.getAttribute("data-reader-view") === "reading";

/**
 * Whether an element would show if its slide were on screen. Reading view
 * hides the slides themselves, so only the elements between `el` and its
 * slide are checked. Breakpoint variants (`hidden md:block`) resolve as usual.
 */
function shown(el: Element, stop: Element) {
  for (let e: Element | null = el; e && e !== stop; e = e.parentElement) {
    if (e.hasAttribute("hidden")) return false;
    const style = getComputedStyle(e);
    if (style.display === "none" || style.visibility === "hidden") return false;
  }
  return true;
}

const escape = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** An element's text as plain HTML: emphasis, code and links kept, every class and style dropped. */
function clean(node: Node, stop: Element, keepTable = false): string {
  if (node.nodeType === Node.TEXT_NODE) return escape(node.textContent ?? "");
  if (!(node instanceof Element) || node.matches(SKIP) || !shown(node, stop)) return "";
  const inner = [...node.childNodes]
    .map((c) => {
      const html = clean(c, stop, keepTable);
      // Pieces laid out side by side (a number beside its label) are separate words.
      return c instanceof Element && html && !getComputedStyle(c).display.startsWith("inline") ? ` ${html} ` : html;
    })
    .join("");
  const tag = node.tagName.toLowerCase();
  if (tag === "br") return "<br>";
  if (keepTable && TABLE.has(tag)) {
    const span = ["colspan", "rowspan", "scope"]
      .filter((a) => node.hasAttribute(a))
      .map((a) => ` ${a}="${escape(node.getAttribute(a) ?? "")}"`)
      .join("");
    return `<${tag}${span}>${inner}</${tag}>`;
  }
  if (!INLINE.has(tag)) return inner;
  if (tag === "a") {
    const href = node.getAttribute("href") ?? "";
    return /^(https?:|\/|#|mailto:)/.test(href) ? `<a href="${escape(href)}">${inner}</a>` : inner;
  }
  return `<${tag}>${inner}</${tag}>`;
}

const plain = (el: Element) => (el.textContent ?? "").replace(/\s+/g, " ").trim();

/**
 * Text that sits in no paragraph or heading (a title slide's byline in a
 * <div>, say), as the nearest element that is laid out as a block.
 */
function looseBlocks(stop: HTMLElement) {
  const found = new Set<HTMLElement>();
  const walker = document.createTreeWalker(stop, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    let el = n.parentElement;
    if (!el || !n.textContent?.trim() || el.closest(BLOCKS) || el.closest(SKIP)) continue;
    while (el !== stop && el.parentElement && getComputedStyle(el).display.startsWith("inline")) el = el.parentElement;
    if (el !== stop && !el.querySelector(BLOCKS) && shown(el, stop)) found.add(el);
  }
  return [...found];
}

function buildSlide(stop: HTMLElement): { title: string; items: Item[] } {
  const loose = new Set(looseBlocks(stop));
  const blocks = [
    ...[...stop.querySelectorAll<HTMLElement>(BLOCKS)].filter(
      (el) => !el.closest(SKIP) && !el.querySelector(BLOCKS) && plain(el) !== "" && shown(el, stop),
    ),
    ...loose,
  ].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  const heading = blocks.find((el) => /^H[1-3]$/.test(el.tagName));
  const items: Item[] = [];
  const tables = new Set<Element>();
  let lastLoose: HTMLElement | null = null;
  let list = null as { parent: Element; item: Extract<Item, { kind: "list" }> } | null;

  for (const el of blocks) {
    if (el === heading) continue;
    const table = el.closest("table");
    if (table) {
      if (!tables.has(table)) {
        tables.add(table);
        items.push({ kind: "table", html: `<table>${clean(table, stop, true).replace(/^<table>|<\/table>$/g, "")}</table>` });
      }
      continue;
    }
    if (el.tagName === "LI" && el.parentElement) {
      if (list?.parent !== el.parentElement) {
        list = { parent: el.parentElement, item: { kind: "list", ordered: el.parentElement.tagName === "OL", items: [] } };
        items.push(list.item);
      }
      list.item.items.push(clean(el, stop).replace(/\s+/g, " ").trim());
      continue;
    }
    list = null;
    const html = clean(el, stop).replace(/\s+/g, " ").trim();
    // Short neighbouring scraps ("Part" then "3") read as one line.
    const prev = items[items.length - 1];
    if (loose.has(el) && lastLoose && prev?.kind === "text" && lastLoose.parentElement === el.parentElement && plain(lastLoose).length + plain(el).length < 40) {
      prev.html += ` ${html}`;
      lastLoose = el;
      continue;
    }
    lastLoose = loose.has(el) ? el : null;
    const tag = /^H[1-3]$/.test(el.tagName) ? "h3" : /^H[4-6]$/.test(el.tagName) ? "h4" : el.tagName === "BLOCKQUOTE" ? "blockquote" : "p";
    items.push({ kind: "text", tag, html });
  }
  return { title: heading ? plain(heading) : "", items };
}

/** An exercise's prompt in full: its first heading, else its first line of text. */
function exercisePrompt(stop: HTMLElement) {
  for (const sel of ["h1, h2, h3", "p, legend, h4"]) {
    const el = [...stop.querySelectorAll(sel)].find((e) => !e.closest("svg, [aria-hidden=true]") && plain(e));
    if (el) return plain(el);
  }
  return "";
}

function build(): Section[] {
  const stops = getDeckStops();
  const numbers = slideNumbers(stops);
  return stops.map((stop, i) => {
    const number = numbers[i];
    if (number === null) return { kind: "exercise", title: exercisePrompt(stop) || stopTitle(stop, i) };
    return { kind: "slide", number, ...buildSlide(stop) };
  });
}

/** Leaves reading view and opens a deck stop, for the exercises. */
function openInSlides(index: number) {
  savePrefs({ ...readPrefs(), view: "default" });
  requestAnimationFrame(() => {
    const stop = getStops()[index];
    if (stop) goTo(stop);
  });
}

export function ReadingView() {
  const pathname = usePathname();
  const [reading, setReading] = useState(false);
  const [sections, setSections] = useState<Section[] | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  /** The stop the student is at, kept current while they scroll, so a switch keeps their place. */
  const place = useRef(0);
  const restore = useRef(false);
  const readingNow = useRef<boolean | null>(null);

  // Follow the layout setting. A switch (not the first look on page load) restores the place.
  useEffect(() => {
    const sync = () => {
      const next = isReading();
      if (next === readingNow.current) return;
      if (readingNow.current !== null) restore.current = true;
      readingNow.current = next;
      setReading(next);
    };
    sync();
    window.addEventListener(PREFS_EVENT, sync);
    return () => window.removeEventListener(PREFS_EVENT, sync);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Mid-switch, the old layout is hidden and the new one not yet built.
        if (isReading() !== !!document.querySelector("[data-reading-view]")) return;
        const stops = getStops();
        if (stops.length > 1) place.current = currentIndex(stops);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Build the article from this page's slides, and mount it where the slides begin.
  useEffect(() => {
    if (!reading) return;
    let el: HTMLElement | null = null;
    const mount = () => {
      const stops = getDeckStops();
      if (stops.length === 0) return false;
      el = document.createElement("div");
      el.setAttribute("data-reading-host", "");
      stops[0].before(el);
      setSections(build());
      setHost(el);
      return true;
    };
    // A deck rendered after a client-side navigation may land a moment later.
    const retry = mount() ? 0 : window.setTimeout(mount, 300);
    return () => {
      window.clearTimeout(retry);
      el?.remove();
      setHost(null);
      setSections(null);
    };
  }, [reading, pathname]);

  // After a switch, scroll to the same stop in the new layout.
  const settle = useCallback(() => {
    if (!restore.current) return;
    restore.current = false;
    requestAnimationFrame(() => {
      // Back in the slide layout, the slides fit the screen again now that they show.
      if (!isReading()) window.dispatchEvent(new Event(PREFS_EVENT));
      const stop = getStops()[place.current];
      if (stop) goTo(stop, { quiet: true });
    });
  }, []);

  useEffect(() => {
    if (!reading || host) settle();
  }, [reading, host, settle]);

  if (!reading || !host || !sections) return null;

  return createPortal(
    <article data-reading-view aria-label="Reading view" className="reading-view">
      <p className="reading-view-note">
        The text of every slide in one column, without figures.{" "}
        <button type="button" onClick={() => openInSlides(place.current)}>
          Back to slides
        </button>
      </p>
      {sections.map((s, i) =>
        s.kind === "exercise" ? (
          <section key={i} data-reading-stop data-exercise aria-labelledby={`reading-${i}`}>
            <p className="reading-view-number" aria-hidden>
              Exercise
            </p>
            <h2 id={`reading-${i}`}>{s.title}</h2>
            <button type="button" onClick={() => openInSlides(i)}>
              Do this exercise in the slides
            </button>
          </section>
        ) : (
          <section key={i} data-reading-stop aria-labelledby={s.title ? `reading-${i}` : undefined} aria-label={s.title ? undefined : `Slide ${s.number}`}>
            <p className="reading-view-number" aria-hidden>
              Slide {s.number}
            </p>
            {s.title ? <h2 id={`reading-${i}`}>{s.title}</h2> : null}
            {s.items.map((item, j) => {
              if (item.kind === "list") {
                const List = item.ordered ? "ol" : "ul";
                // Items that carry their own numbers need no second marker.
                const numbered = item.items.every((html) => /^\d/.test(html));
                return (
                  <List key={j} className={numbered ? "reading-view-numbered" : undefined}>
                    {item.items.map((html, k) => (
                      <li key={k} dangerouslySetInnerHTML={{ __html: html }} />
                    ))}
                  </List>
                );
              }
              if (item.kind === "table") {
                return <div key={j} className="reading-view-table" dangerouslySetInnerHTML={{ __html: item.html }} />;
              }
              const Tag = item.tag;
              return <Tag key={j} dangerouslySetInnerHTML={{ __html: item.html }} />;
            })}
          </section>
        ),
      )}
    </article>,
    host,
  );
}
