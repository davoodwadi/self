/**
 * CourseChrome: the shared furniture of every course page, mounted once at
 * the end of each course layout's <body>: slide fitting, keyboard control of
 * the deck, reading view, the reading ruler, an offer to resume, and the slide list, read aloud and reading settings buttons.
 * ReaderPrefsBoot goes first in <body> instead, so saved choices apply before
 * the page paints and the skip link is the first thing Tab reaches.
 */

import { Atkinson_Hyperlegible } from "next/font/google";
import { FitSlides } from "@/components/slide-components/FitSlides";
import { DeckKeys } from "./DeckKeys";
import { FigureRoles } from "./FigureRoles";
import { KeyActivate } from "./KeyActivate";
import { ReadAloud } from "./ReadAloud";
import { ReaderSettings } from "./ReaderSettings";
import { ReadingRuler } from "./ReadingRuler";
import { ReadingView } from "./ReadingView";
import { ResumePrompt } from "./ResumePrompt";
import { SkipLink } from "./SkipLink";
import { SlideOutline } from "./SlideOutline";
import { SystemPrefs } from "./SystemPrefs";
import { PREFS_BOOT_SCRIPT } from "./prefs";
import "./a11y.css";

// Loaded only when a student picks it, so nobody else downloads it.
const hyperlegible = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

/**
 * Read aloud's spoken word, inside the tinted block. Kept out of a11y.css
 * because the CSS build does not parse the ::highlight pseudo-element yet.
 */
const WORD_STYLE =
  "::highlight(read-aloud-word){background-color:color-mix(in srgb,var(--signal) 38%,transparent);color:var(--ink)}" +
  "@media (forced-colors:active){::highlight(read-aloud-word){background-color:Highlight;color:HighlightText}}";

/** First in <body>: the saved choices, applied before paint, then the skip link, so Tab reaches it first. */
export function ReaderPrefsBoot() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PREFS_BOOT_SCRIPT }} />
      <SkipLink />
    </>
  );
}

export function CourseChrome() {
  return (
    <>
      <style>{`:root{--font-readable:${hyperlegible.style.fontFamily}}${WORD_STYLE}`}</style>
      <SystemPrefs />
      <FitSlides />
      <DeckKeys />
      <KeyActivate />
      <FigureRoles />
      <ReadingView />
      <ReadingRuler />
      <div data-reader-chrome className="fixed bottom-4 right-4 z-[60] flex items-end gap-2 md:bottom-6 md:right-6">
        <ResumePrompt />
        <SlideOutline />
        <ReadAloud />
        <ReaderSettings />
      </div>
    </>
  );
}
