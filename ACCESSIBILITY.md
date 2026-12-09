# Accessibility features of the course website

This page lists the accessibility tools built into every course on the site: AI in Business, Consumer Behavior, Digital Marketing and E-Commerce, Digital Transformation, Introduction to Marketing, Marketing Research and Analytics, Marketing Strategy, and Responsible AI and Algorithmic Governance, plus the course index.

Every feature is built into the site's own code. There is no third-party overlay, no tracking and no account. Choices are saved only in the student's own browser. A student who never opens the settings sees each course as designed, except that theme, contrast and motion follow the settings of their own computer.

## Where students find them

A public page at `/courses/accessibility` explains these tools to students in plain terms. Its text lives in `src/app/(courses-index)/courses/accessibility/accessibility.md`. It is linked from the course index and from "About these tools" in the reading settings panel, so it can be reached from every course page.

Three round buttons sit in the lower right corner of every deck:

1. **Slide list** (list icon): every slide by title, and a box to jump to a slide by number.
2. **Read aloud** (speaker icon): reads the deck aloud from the slide in view.
3. **Reading settings** (accessibility icon): the panel described below, with links to print the deck and to the keyboard shortcuts.

## Reading settings

Each setting is a group of native radio buttons, so it works with the keyboard and with screen readers like any form. Choices apply at once, carry across every course and every week, and are restored before the page paints, so the default look never flashes first.

| Setting | Options | What it does |
| --- | --- | --- |
| Layout | Slides, Reading view | Reading view turns the deck into one plain column of text (see below). |
| Text size | Default, Larger, Largest | Scales all text to 115% or 130%. Slides then scroll at full size instead of shrinking to fit the screen. |
| Typeface | Course, Hyperlegible | Switches running text to Atkinson Hyperlegible, a typeface designed to keep look-alike letters (I, l, 1 and O, 0) apart. It downloads only for students who choose it. |
| Spacing | Default, Wider | Sets line, letter and word spacing for running text to the values of WCAG 1.4.12 (text spacing). |
| Contrast | As system, High | Gives secondary text and hairlines the full ink colour. "As system" turns it on when the computer asks for more contrast. |
| Theme | As system, Light, Dark | A dark palette for each course, with accent colours lifted to keep their contrast. Figures keep their light ground so their drawings read as designed. "As system" follows the computer's dark mode, and changes with it while a page is open. |
| Colour vision | Standard, Red-green safe | In Consumer Behavior, Introduction to Marketing, Marketing Strategy and Responsible AI, where a figure contrasts two accent colours that look alike to red-green colour-blind readers, it swaps one for a blue or amber that stays distinct. |
| Reading ruler | Off, On | A clear band a few lines tall with the page above and below it dimmed, to keep the eye on the lines being read (see below). |
| Motion | As system, Reduced | Turns off transitions, animations and smooth scrolling. "As system" already follows the operating system's reduced-motion setting. |

A Reset link returns every setting to the default.

## Skip link

The first press of Tab on any course page shows a "Skip to slides" link in the upper left corner. It takes a keyboard user past the header and navigation to the slide in view. In reading view it reads "Skip to the text", and on a course's contents page "Skip to content". It stays out of sight until it has focus.

## Windows high contrast

Windows can repaint every page in the student's own high contrast colours. The course pages take those colours for text, backgrounds and buttons. Figures keep their own colours on their own light ground, because the drawing is the content and forced colours would flatten every fill to one colour. States shown only by a tint or shadow (a selected exercise card, the paragraph being read aloud, the spoken word) get an outline or highlight in the system's own colours instead.

## Reading view

Reading view shows the deck as one column of plain text. It is meant for students who zoom far in, use a screen magnifier, read on a phone, or find slide layouts tiring.

1. Each slide becomes a section with its slide number, its heading, then its text in page order. Lists stay lists, tables stay tables, and bold, italics and links are kept.
2. Figures are left out. So are the labels and controls of interactive figures, which mean nothing without the drawing.
3. Each exercise gets a short entry with its prompt and a button, "Do this exercise in the slides", which opens it in the slide layout.
4. The text is taken from the slides already on the page, so the course markdown remains the only source and nothing extra has to be written or kept in step.
5. Switching between slides and reading view keeps the student's place.
6. The slide list, keyboard keys, read aloud and print all work in reading view.

## Reading ruler

The reading ruler supports readers with dyslexia or attention difficulties, who can lose their line in dense text.

1. With a mouse, the band follows the pointer.
2. With the keyboard or on a touch screen, the band rests a third of the way down the screen and the text scrolls through it.
3. While read aloud runs, the band moves to the paragraph being read.
4. It works in the slide layout and in reading view, and it never prints.

## Resume where you left off

Each deck remembers the last slide a student reached. When they open the deck again at its start, a small button above the corner buttons offers "Continue from slide 14". It goes away once they continue, close it, or start reading from the beginning. The place is kept only in the student's own browser (the 60 most recent decks), and it works in both the slide layout and reading view.

## Read aloud

Read aloud uses the speech voices built into the student's own device (macOS, Windows, ChromeOS, Android and iOS all include them).

1. It starts at the slide in view and turns the pages as it goes.
2. It reads each slide's own sentences in page order: headings, paragraphs, list items, quotes and table cells. Drawings, hidden text and the site's buttons are skipped.
3. The paragraph being read is tinted, and the word being spoken is highlighted, so students can follow along. Word highlighting depends on the voice reporting its place, which the built-in voices of most systems do.
4. Controls: pause and resume, stop, and a speed button that steps through 1×, 1.25×, 1.5× and 0.75×. The speed is remembered.
5. Jumping to another slide while reading carries on from there.
6. On a browser with no speech voice installed, the button explains this instead of failing silently.

## Keyboard control

The whole deck can be used without a mouse. Press **?** on any deck to see this list.

| Action | Keys |
| --- | --- |
| Next slide | ↓, →, Page Down, Space |
| Previous slide | ↑, ←, Page Up, Shift + Space |
| First or last slide | Home, End |
| Go to a slide by number | G |
| Read aloud from this slide, pause or resume | R |
| Stop reading aloud | Esc |
| Switch between slides and reading view | V |
| Turn the reading ruler on or off | L |
| Show these shortcuts | ? |

Details that make this work well:

1. A slide taller than the screen scrolls through first, so no text is skipped.
2. After a jump, keyboard focus moves to the new slide, so Tab carries on from there, and screen readers announce "Slide 9 of 26" with the slide's title.
3. The keys never take over a text field, a slider or a group of tabs.
4. Every interactive figure works by keyboard. Drawn buttons respond to Enter and Space. Drawn sliders move with the arrow keys, Page Up and Page Down, Home and End, and report their value to screen readers.
5. Screen readers can reach these controls. A static figure is announced as one picture, but a figure that holds a control is announced as a labelled group, so each of its buttons and sliders is named and can be operated.
6. A visible focus ring in each course's accent colour shows where the keyboard is.
7. Focus never hides behind the corner buttons. A control tabbed to near the bottom of the screen scrolls up clear of them.

## Exercises

Every exercise type (quiz, match-up, sort into groups, put it in order, which one is it) works by keyboard and screen reader, with no dragging anywhere.

1. Every card, group, slot and option is a native button, so Tab, Enter and Space work as they do anywhere, and screen readers announce whether a card is selected.
2. A status line under each exercise says what to do next and how each move went ("Not Rule-based software. Try another."), and screen readers read it out as it changes. A quiz's result and explanation are read out too.
3. Focus follows the work. After a right move, focus goes to the next card, term or step still to place, or to "Next case" once a case is solved. After a wrong move it stays where another try can be made. After "Check answer" it goes to "Try again", and from there back to the options. So a keyboard or screen reader user never has to search for where to carry on.
4. Feedback never relies on colour alone: every right or wrong card also carries a tick or a cross and the words "Correct" or "Not quite".
5. The instructions say "choose" rather than "tap", so they read correctly with a mouse, a keyboard or a touch screen.

## Printing

"Print these slides" in the reading settings, or the browser's own print command, gives one slide per page without the buttons and navigation. In reading view it prints the plain article instead.

## Standards these features address

The features map onto these success criteria of the Web Content Accessibility Guidelines (WCAG) 2.2. This is a list of what the tools are designed for, not a claim of full conformance, which would need a formal audit.

| Criterion | Feature |
| --- | --- |
| 1.4.3 Contrast (minimum) and 1.4.6 Contrast (enhanced) | High contrast setting, contrast-checked dark palettes |
| 1.4.1 Use of colour | Red-green safe palettes |
| 1.4.4 Resize text and 1.4.10 Reflow | Text size setting, reading view |
| 1.4.8 Visual presentation | Typeface, spacing, theme and reading view |
| 1.4.12 Text spacing | Spacing setting at the WCAG values |
| 2.1.1 Keyboard | Keyboard deck control, keyboard figures |
| 2.3.3 Animation from interactions | Motion setting |
| 2.4.1 Bypass blocks | Skip link |
| 2.4.3 Focus order and 2.4.7 Focus visible | Focus moves with each jump, focus ring |
| 2.4.11 Focus not obscured (minimum) | Scroll padding that keeps focus clear of the corner buttons |
| 2.4.5 Multiple ways | Slide list and jump by number |
| 4.1.2 Name, role, value | Controls inside figures exposed as named buttons and sliders |
| 4.1.3 Status messages | Announced slide changes |

## How the features were checked

1. Reading view was compared against the slides of 24 decks (three weeks in each of eight courses): every sentence on every slide appears in the article.
2. Word highlighting was checked over 40 consecutive utterances across several slides, including words inside bold text and later pieces of long paragraphs.
3. The dark theme and the red-green safe palettes were generated against contrast targets and checked with a colour-blindness simulation.
4. Every setting was checked on desktop and phone widths for text that overflows or collides with the buttons.
5. Each exercise type was worked through by keyboard, through right and wrong answers to the end, checking where focus lands after every move.
6. In eight decks across eight courses, every figure that holds a control was confirmed to be announced as a labelled group with named controls, and to keep its light ground in the dark theme.
7. The skip link was worked through by keyboard on a deck, in reading view and on a contents page. The theme was checked to follow the system on load and while a page is open, and an explicit Light choice to override a dark system.
8. Windows high contrast was emulated in Chromium: figures keep their ground, the page takes the system colours, and a selected exercise card shows an outline.

Still to check: real printed output from each course, and read aloud with the voices of macOS and Windows (the development browser has none).

## Where the code lives

All of it is in `src/components/a11y/`, mounted once in each course layout through `CourseChrome`.

| File | Role |
| --- | --- |
| `CourseChrome.tsx` | Mounts everything below, loads the Hyperlegible font |
| `prefs.ts` | The settings, their storage and the script that applies them before paint |
| `ReaderSettings.tsx` | The settings panel |
| `a11y.css` | The styles each setting applies, reading view, focus ring, print |
| `ReadingView.tsx` | Builds the reading view article from the slides |
| `ReadAloud.tsx` | Read aloud and word highlighting |
| `DeckKeys.tsx` | Keyboard deck control and the shortcut list |
| `SlideOutline.tsx` | The slide list |
| `KeyActivate.tsx` | Enter and Space for buttons drawn in figures |
| `keyboard.ts` | `sliderProps`, keyboard support for sliders drawn in figures |
| `ReadingRuler.tsx` | The reading ruler |
| `ResumePrompt.tsx` | Remembers each deck's place and offers to continue |
| `SkipLink.tsx` | The skip link, first in every page |
| `SystemPrefs.tsx` | Follows the computer's dark mode and contrast while a page is open |
| `FigureRoles.tsx` | Turns figures that hold controls into labelled groups for screen readers |
| `../exercises/parts.tsx` | `focusNext`, which moves focus on after each exercise answer |
| `deck.ts` | Shared helpers: finding slides, the current slide, jumping |

Each course's dark and red-green safe colours are set at the end of its own `globals.css`.
