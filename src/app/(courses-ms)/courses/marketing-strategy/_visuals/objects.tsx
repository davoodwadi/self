/* ==========================================================================
   Shared objects: what the weeks draw, built on ./kit. See "Shared pieces"
   in the root CLAUDE.md and the course CLAUDE.md for the figure style.
   ========================================================================== */

import React from "react";
import { INK, LINE, PAPER, SIGNAL, r2 } from "./kit";

/**
 * A human buyer, head and shoulders, centred on (cx, cy) at scale s: paper
 * fill, ink outline. About 40 wide and 50 tall at s = 1.
 */
export function Person({ cx, cy, s = 1, color = INK }: { cx: number; cy: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${r2(cx)} ${r2(cy)}) scale(${s})`} stroke={color} strokeWidth={r2(LINE.outline / s)} strokeLinejoin="round" fill={PAPER}>
      <path d="M-20 26V14Q-20 2 -8 0H8Q20 2 20 14V26Z" />
      <circle cx={0} cy={-13} r={10} />
    </g>
  );
}

/**
 * An AI agent, centred on (cx, cy) at scale s: a console head with two eyes
 * and an antenna, drawn in the accent so it reads apart from a person.
 */
export function Agent({ cx, cy, s = 1, color = SIGNAL }: { cx: number; cy: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${r2(cx)} ${r2(cy)}) scale(${s})`} stroke={color} strokeWidth={r2(LINE.outline / s)} strokeLinejoin="round" strokeLinecap="round" fill={PAPER}>
      <line x1={0} y1={-16} x2={0} y2={-23} />
      <circle cx={0} cy={-25} r={2.4} fill={color} />
      <rect x={-19} y={-16} width={38} height={30} rx={7} />
      <rect x={-9} y={-6} width={5} height={7} fill={color} stroke="none" />
      <rect x={4} y={-6} width={5} height={7} fill={color} stroke="none" />
      <path d="M-12 14V22H12V14" fill="none" />
    </g>
  );
}
