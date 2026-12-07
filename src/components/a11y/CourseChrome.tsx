/**
 * CourseChrome: the shared furniture of every course page, mounted once at
 * the end of each course layout's <body>. Slide fitting plus the reading
 * settings button. ReaderPrefsBoot goes first in <body> instead, so saved
 * choices apply before the page paints.
 */

import { Atkinson_Hyperlegible } from "next/font/google";
import { FitSlides } from "@/components/slide-components/FitSlides";
import { ReaderSettings } from "./ReaderSettings";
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

export function ReaderPrefsBoot() {
  return <script dangerouslySetInnerHTML={{ __html: PREFS_BOOT_SCRIPT }} />;
}

export function CourseChrome() {
  return (
    <>
      <style>{`:root{--font-readable:${hyperlegible.style.fontFamily}}`}</style>
      <FitSlides />
      <ReaderSettings />
    </>
  );
}
