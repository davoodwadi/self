"use client";

/**
 * KeyActivate: Enter and Space press any control that is not a native
 * button but says it is one (`role="button"`, a tab, checkbox, switch,
 * option or radio), as a native button would. Figures draw such controls as
 * SVG groups, which browsers do not activate from the keyboard. A control
 * that handles the key itself calls preventDefault and is left alone.
 */

import { useEffect } from "react";

const ROLES = "[role=button], [role=tab], [role=checkbox], [role=switch], [role=option], [role=radio], [role=menuitem]";
const NATIVE = "button, a[href], input, select, textarea, summary";

export function KeyActivate() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.key !== "Enter" && e.key !== " ") return;
      const target = e.target;
      if (!(target instanceof Element) || target.matches(NATIVE) || !target.matches(ROLES)) return;
      if (target.getAttribute("aria-disabled") === "true") return;
      e.preventDefault();
      target.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
