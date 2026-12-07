"use client";

/**
 * FigureRoles: lets screen readers reach the controls drawn inside figures.
 *
 * Figures are `<svg role="img">`, which tells assistive technology to treat
 * the drawing as one picture and ignore what is inside it. That is right for
 * a static figure, but it hides the sliders and buttons of an interactive
 * one. Every figure that holds a control becomes `role="group"` instead,
 * keeping its label, so its controls are announced and its text can be read.
 * `data-figure` marks it, so styles written for figures still apply.
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CONTROLS =
  "[role=slider], [role=button], [role=checkbox], [role=switch], [role=radio], [role=tab], [role=option], [role=menuitem], a[href], [tabindex]:not([tabindex='-1'])";

function expose() {
  document.querySelectorAll('svg[role="img"]').forEach((svg) => {
    if (!svg.querySelector(CONTROLS)) return;
    svg.setAttribute("role", "group");
    svg.setAttribute("data-figure", "");
  });
}

export function FigureRoles() {
  const pathname = usePathname();
  useEffect(() => {
    expose();
    // Figures that mount later (a tab, a revealed step) are caught as they appear.
    let timer = 0;
    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(expose, 150);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);
  return null;
}
