# Marketing Strategy: figure style

This is an undergraduate capstone. Its decks read like a well-set strategy textbook: plain, exact and argument-first. Figures are the diagrams a strategy text would print (a value bar, a positioning map, a response curve, a hierarchy), drawn flat and labelled directly.

The reference figure is `ValueStick` in `week1/visuals.tsx` (Value Creation and Value Capture): flat fills, 1.25 ink outlines, hairline ticks, and sentence-case labels set beside what they name. Later figures match it.

## Palette

Defined in `(courses-ms)/globals.css`, with constants in `_visuals/kit.tsx`.

| Token | Use it for | Hex |
|---|---|---|
| `--paper` | page ground, figure wells | `#FBFBFA` |
| `--paper-3` | filled zones that carry no emphasis | `#E8EAE7` |
| `--ink` / `--ink-2` / `--ink-3` | headings and outlines / body / captions | `#16191D` / `#2A2E33` / `#5B6168` |
| `--rule` / `--rule-2` | hairlines | `#E1E3E1` / `#C2C6C3` |
| `--signal` | bottle green: the firm's own position, share or key quantity, and AI agents | `#1D5C45` |
| `SIGNAL_SOFT` | a flat green fill for an area that belongs to the signal subject | `#DCE8E2` |
| `--counter` | bronze: the rival or the contrast case | `#6B4A2B` |

Type: Public Sans throughout, with tabular numerals for quantities. Headings take their weight from 600.

## The feel

- Slide text is ink, with key terms in bold ink (`Term`). Thin grey rules separate blocks.
- Figures are real diagrams with honest axes and direct labels. Flat fills only.
- Green marks one subject per figure. Bronze appears only where a figure sets a rival or a second case against it.
- A human buyer is `Person` in ink and an AI agent is `Agent` in green, so students can tell at a glance who is choosing.
- Labels read at 11px or more on the rendered slide.
