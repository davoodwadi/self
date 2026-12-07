/**
 * Keyboard support for controls drawn in SVG, shared by every course.
 *
 * `sliderProps` makes a dragged element a slider: focusable, announced with
 * its value, and moved with the arrow keys (one step), Page Up and Page Down
 * (a larger step), Home and End. Up and Right raise the value. Spread it on
 * the same element as the pointer handlers.
 *
 * Buttons drawn in SVG (`role="button"` on a <g>) need no helper: Enter and
 * Space press them through KeyActivate, mounted once in CourseChrome.
 */

import type React from "react";

type SliderOptions = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  /** The Page Up and Page Down step. Defaults to five steps. */
  page?: number;
  /** How the value is read out, e.g. "80% retention". Defaults to the number. */
  text?: string;
  vertical?: boolean;
  onChange: (value: number) => void;
};

export function sliderProps({ label, value, min, max, step, page, text, vertical, onChange }: SliderOptions) {
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v / step) * step));
  return {
    role: "slider" as const,
    tabIndex: 0,
    "aria-label": label,
    "aria-valuemin": min,
    "aria-valuemax": max,
    "aria-valuenow": value,
    "aria-valuetext": text,
    "aria-orientation": vertical ? ("vertical" as const) : ("horizontal" as const),
    onKeyDown: (e: React.KeyboardEvent) => {
      const big = page ?? step * 5;
      const next: Record<string, number> = {
        ArrowUp: value + step,
        ArrowRight: value + step,
        ArrowDown: value - step,
        ArrowLeft: value - step,
        PageUp: value + big,
        PageDown: value - big,
        Home: min,
        End: max,
      };
      if (!(e.key in next)) return;
      e.preventDefault();
      // Rounding to the step keeps 0.1 + 0.2 style drift out of the value.
      onChange(Number(clamp(next[e.key]).toFixed(6)));
    },
  };
}
