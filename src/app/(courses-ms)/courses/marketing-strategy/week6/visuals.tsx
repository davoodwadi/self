"use client";

import React, { useState } from "react";
import {
  Arrow,
  BODY,
  COUNTER,
  COUNTER_SOFT,
  Frame,
  INK,
  INK3,
  LINE,
  PAPER,
  PAPER3,
  RULE2,
  SIGNAL,
  SIGNAL_SOFT,
  Slider,
  r2,
} from "../_visuals/kit";
import { Person } from "../_visuals/objects";

const NUM = { fontVariantNumeric: "lining-nums tabular-nums" } as const;

function T({
  x,
  y,
  children,
  anchor = "start",
  size = 12,
  weight = 400,
  fill = INK3,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  weight?: number;
  fill?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={BODY} fontSize={size} fontWeight={weight} fill={fill} style={NUM}>
      {children}
    </text>
  );
}

/** A rotated axis name, centred on (x, y). */
function YName({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <text transform={`translate(${x} ${y}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={12} fontWeight={600} fill={INK}>
      {children}
    </text>
  );
}

/** A small shopfront centred on (cx, cy): a striped awning over a door. About 22 wide at s = 1. */
function Shop({ cx, cy, s = 1, color = COUNTER }: { cx: number; cy: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${r2(cx)} ${r2(cy)}) scale(${s})`} stroke={color} strokeWidth={r2(LINE.outline / s)} strokeLinejoin="round" fill={PAPER}>
      <rect x={-10} y={-3} width={20} height={13} />
      <path d="M-12 -3L-9 -10H9L12 -3Z" fill={COUNTER_SOFT} />
      <rect x={-3} y={3} width={6} height={7} fill={color} stroke="none" />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Balancing the Innovation Portfolio: the three-horizon matrix. Technical
   capability novelty against market segment novelty, divided into core,
   adjacent and transformational zones with a 70, 20, 10 allocation.
   -------------------------------------------------------------------------- */

export function HorizonsMatrix() {
  const x0 = 104;
  const cw = 144;
  const yb = 340;
  const ch = 104;
  const cx = (c: number) => x0 + c * cw;
  const cy = (r: number) => yb - (r + 1) * ch;
  const fills = [PAPER3, "#D8DCD7", "#C6CBC5"];
  const ticks = ["Existing", "Adjacent", "New"];
  const zones = [
    { c: 0, r: 0, name: "Core", share: "70%", risk: "Lowest risk" },
    { c: 1, r: 1, name: "Adjacent", share: "20%", risk: "Moderate risk" },
    { c: 2, r: 2, name: "Transformational", share: "10%", risk: "Highest risk" },
  ];
  const examples = [
    { c: 0, r: 0, text: "Camera refinement" },
    { c: 1, r: 0, text: "Cordless mower" },
    { c: 2, r: 1, text: "Cloud computing" },
    { c: 1, r: 2, text: "mRNA therapeutics" },
  ];

  return (
    <Frame
      width={560}
      height={392}
      label="A three by three matrix. Technical capability novelty rises from existing to adjacent to new on the vertical axis, and market segment novelty rises the same way on the horizontal axis. The bottom-left cell is the core zone, taking 70 percent of R&D at the lowest risk, with annual camera refinements as an example. The surrounding L-shaped band is the adjacent zone, taking 20 percent at moderate risk, with a cordless mower on a proven battery pack. The outer band, where either the technology or the market is new, is the transformational zone, taking 10 percent at the highest risk, with cloud computing and mRNA therapeutics."
    >
      <rect x={x0} y={cy(2)} width={cw * 3} height={ch * 3} fill={fills[2]} />
      <rect x={x0} y={cy(1)} width={cw * 2} height={ch * 2} fill={fills[1]} />
      <rect x={x0} y={cy(0)} width={cw} height={ch} fill={fills[0]} />
      <path d={`M${cx(1)} ${yb}V${cy(0)}H${x0}`} fill="none" stroke={INK} strokeWidth={LINE.outline} />
      <path d={`M${cx(2)} ${yb}V${cy(1)}H${x0}`} fill="none" stroke={INK} strokeWidth={LINE.outline} />
      <rect x={x0} y={cy(2)} width={cw * 3} height={ch * 3} fill="none" stroke={INK} strokeWidth={LINE.outline} />

      {zones.map((z) => (
        <g key={z.name}>
          <T x={cx(z.c) + 12} y={cy(z.r) + 22} size={13} weight={600} fill={INK}>{z.name}</T>
          <text x={cx(z.c) + 12} y={cy(z.r) + 50} fontFamily={BODY} fontSize={24} fontWeight={600} fill={INK} style={NUM}>{z.share}</text>
          <T x={cx(z.c) + 12} y={cy(z.r) + 68} fill={INK}>{z.risk}</T>
        </g>
      ))}
      {examples.map((e) => {
        const x = cx(e.c) + 16;
        const y = e.r === 0 && e.c === 0 ? cy(0) + 90 : cy(e.r) + ch / 2 + 4;
        return (
          <g key={e.text}>
            <circle cx={x} cy={y - 4} r={4} fill={INK} />
            <T x={x + 9} y={y} fill={INK}>{e.text}</T>
          </g>
        );
      })}

      {ticks.map((t, i) => (
        <g key={t}>
          <T x={cx(i) + cw / 2} y={yb + 18} anchor="middle">{t}</T>
          <T x={x0 - 8} y={cy(i) + ch / 2 + 4} anchor="end">{t}</T>
        </g>
      ))}
      <T x={x0 + (cw * 3) / 2} y={yb + 42} anchor="middle" weight={600} fill={INK}>Market segment novelty</T>
      <YName x={20} y={cy(1) + ch / 2}>Technical capability novelty</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Diffusion of Innovations and Crossing the Chasm: Rogers' bell-shaped
   adoption curve, split by Moore's chasm between the visionary early
   adopters and the pragmatic early majority, with a beachhead niche.
   -------------------------------------------------------------------------- */

export function ChasmCurve() {
  const gap = 46;
  const unit = 112;
  const base = 206;
  const peak = 148;
  const px = (z: number) => r2(48 + (z + 3) * unit + (z >= -1 ? gap : 0));
  const py = (z: number) => r2(base - peak * Math.exp((-z * z) / 2));
  const area = (a: number, b: number) => {
    const n = 24;
    const pts = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
    // Points at z = -1 belong to the right side of the chasm unless the span ends there.
    const xs = (z: number) => (b <= -1 ? r2(48 + (z + 3) * unit) : px(z));
    return `M${xs(a)} ${base}` + pts.map((z) => `L${xs(z)} ${py(z)}`).join("") + `L${xs(b)} ${base}Z`;
  };
  const curve = (a: number, b: number) => {
    const n = 60;
    const xs = (z: number) => (b <= -1 ? r2(48 + (z + 3) * unit) : px(z));
    return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
      .map((z, i) => `${i ? "L" : "M"}${xs(z)} ${py(z)}`)
      .join("");
  };
  const groups = [
    { a: -3, b: -2, name: "Innovators", share: "2.5%" },
    { a: -2, b: -1, name: "Early adopters", share: "13.5%" },
    { a: -1, b: 0, name: "Early majority", share: "34%" },
    { a: 0, b: 1, name: "Late majority", share: "34%" },
    { a: 1, b: 3, name: "Laggards", share: "16%" },
  ];
  const beach = { a: -1, b: -0.72 };
  const chasmX = r2(48 + 2 * unit + gap / 2);
  const bx = r2((px(beach.a) + px(beach.b)) / 2);

  return (
    <Frame
      width={800}
      height={262}
      label="A bell-shaped adoption curve divided into innovators, 2.5 percent of buyers, early adopters, 13.5 percent, early majority, 34 percent, late majority, 34 percent, and laggards, 16 percent. A gap in the curve, the chasm, separates the early adopters, labelled visionaries, from the early majority, labelled pragmatists. A narrow green slice at the near edge of the early majority marks the beachhead niche a firm dominates first."
    >
      {groups.map((g) => (
        <path key={g.name} d={area(g.a, g.b)} fill={PAPER3} stroke={PAPER} strokeWidth={1.5} />
      ))}
      <path d={area(beach.a, beach.b)} fill={SIGNAL} />
      <path d={curve(-3, -1)} fill="none" stroke={INK} strokeWidth={LINE.outline} />
      <path d={curve(-1, 3)} fill="none" stroke={INK} strokeWidth={LINE.outline} />
      <line x1={r2(48 + 2 * unit)} y1={py(-1)} x2={r2(48 + 2 * unit)} y2={base} stroke={INK} strokeWidth={LINE.outline} />
      <line x1={px(-1)} y1={py(-1)} x2={px(-1)} y2={base} stroke={INK} strokeWidth={LINE.outline} />
      <line x1={40} y1={base} x2={790} y2={base} stroke={INK} strokeWidth={LINE.outline} />

      <T x={chasmX} y={py(-1) - 14} anchor="middle" size={13} weight={600} fill={INK}>Chasm</T>
      <T x={r2(48 + 1.5 * unit)} y={py(-1) - 6} anchor="middle" weight={600} fill={INK}>Visionaries</T>
      <T x={px(-0.2) + 8} y={py(0) - 12} anchor="middle" weight={600} fill={INK}>Pragmatists</T>
      <line x1={bx} y1={py(beach.b) - 4} x2={bx} y2={28} stroke={SIGNAL} strokeWidth={LINE.hair * 1.6} />
      <T x={bx - 6} y={30} anchor="end" weight={600} fill={SIGNAL}>Beachhead niche</T>

      {groups.map((g) => {
        const mid = g.name === "Laggards" ? 2 : (g.a + g.b) / 2;
        const x = g.b <= -1 ? r2(48 + (mid + 3) * unit) : px(mid);
        return (
          <g key={g.name}>
            <T x={x} y={base + 20} anchor="middle" weight={600} fill={INK}>{g.name}</T>
            <T x={x} y={base + 37} anchor="middle">{g.share}</T>
          </g>
        );
      })}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Direct and Indirect Network Effects: as users join, a single-sided network
   adds a connection path to every peer, while a two-sided platform grows
   buyer and seller pairs as each side attracts the other.
   -------------------------------------------------------------------------- */

export function NetworkLab() {
  const [n, setN] = useState(6);
  const paths = (n * (n - 1)) / 2;
  const sellers = Math.max(1, Math.floor(n / 2));
  const pairs = n * sellers;

  const ring = { x: 196, y: 170, r: 104 };
  const nodes = Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: r2(ring.x + ring.r * Math.cos(a)), y: r2(ring.y + ring.r * Math.sin(a)) };
  });

  const colY = (k: number, count: number, top: number, bottom: number) =>
    count === 1 ? (top + bottom) / 2 : r2((top + bottom) / 2 - (Math.min(30, (bottom - top) / (count - 1)) * (count - 1)) / 2 + k * Math.min(30, (bottom - top) / (count - 1)));
  const two = n > 6;
  const rows = two ? Math.ceil(n / 2) : n;
  const buyers = Array.from({ length: n }, (_, k) => ({
    x: two ? 484 + (k % 2) * 32 : 500,
    y: two ? r2(colY(Math.floor(k / 2), rows, 72, 262) + (k % 2) * 14) : colY(k, n, 72, 262),
  }));
  const shops = Array.from({ length: sellers }, (_, k) => ({ x: 720, y: colY(k, sellers, 72, 262) }));

  return (
    <div>
      <Frame
        width={800}
        height={340}
        label={`Two networks with ${n} users each. On the left, a single-sided network where every user links to every peer has ${paths} connection paths. On the right, a two-sided platform where ${n} buyers have attracted ${sellers} sellers has ${pairs} buyer and seller pairs, and curved arrows show each side attracting more of the other.`}
      >
        <T x={ring.x} y={24} anchor="middle" size={13} weight={600} fill={INK}>Direct network effects</T>
        {nodes.flatMap((p, i) =>
          nodes.slice(i + 1).map((q, j) => <line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={SIGNAL} strokeWidth={LINE.hair * 1.4} />),
        )}
        {nodes.map((p, i) => (
          <Person key={i} cx={p.x} cy={p.y + 2} s={0.4} />
        ))}

        <line x1={398} y1={18} x2={398} y2={330} stroke={RULE2} strokeWidth={LINE.hair} />

        <T x={610} y={24} anchor="middle" size={13} weight={600} fill={INK}>Indirect network effects</T>
        <T x={500} y={50} anchor="middle" weight={600} fill={INK}>Buyers</T>
        <T x={720} y={50} anchor="middle" weight={600} fill={COUNTER}>Sellers</T>
        {buyers.flatMap((b, i) =>
          shops.map((s, j) => <line key={`${i}-${j}`} x1={b.x + 10} y1={b.y} x2={s.x - 13} y2={s.y} stroke={SIGNAL} strokeWidth={LINE.hair * 1.4} />),
        )}
        {buyers.map((b, i) => (
          <Person key={i} cx={b.x} cy={b.y + 2} s={0.36} />
        ))}
        {shops.map((s, i) => (
          <Shop key={i} cx={s.x} cy={s.y} s={1} />
        ))}
        <path d="M548 44Q610 30 672 44" fill="none" stroke={INK} strokeWidth={LINE.outline} />
        <path d="M664 38L673 44.5L663 48" fill="none" stroke={INK} strokeWidth={LINE.outline} strokeLinejoin="round" />
        <path d="M672 282Q610 296 548 282" fill="none" stroke={INK} strokeWidth={LINE.outline} />
        <path d="M556 288L547 281.5L557 278" fill="none" stroke={INK} strokeWidth={LINE.outline} strokeLinejoin="round" />

        <T x={ring.x} y={316} anchor="middle" fill={INK}>Connection paths</T>
        <text x={ring.x} y={336} textAnchor="middle" fontFamily={BODY} fontSize={18} fontWeight={600} fill={SIGNAL} style={NUM}>{paths}</text>
        <T x={610} y={316} anchor="middle" fill={INK}>Buyer and seller pairs</T>
        <text x={610} y={336} textAnchor="middle" fontFamily={BODY} fontSize={18} fontWeight={600} fill={SIGNAL} style={NUM}>{pairs}</text>
      </Frame>
      <Slider label="Users on the network" value={n} min={2} max={12} onChange={setN} labelWidth="10rem" />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Servitization and Outcome-Based Business Models: four industrial value
   propositions, from a one-time engine sale to Power-by-the-Hour. Each shows
   what the airline pays for, the vendor's revenue over eight periods, and
   when the vendor gains. A breakdown pays the seller in the first model and
   costs the vendor in the last.
   -------------------------------------------------------------------------- */

const SERVICE = [
  { title: ["Equipment", "sale"], pays: ["Per engine"], bars: [100, 0, 0, 0, 22, 0, 0, 16], gains: ["When spare", "parts break"], mark: 4 },
  { title: ["Maintenance", "contract"], pays: ["Per engine,", "plus a yearly fee"], bars: [100, 14, 14, 14, 14, 14, 14, 14], gains: ["When the", "contract renews"] },
  { title: ["Usage-based", "subscription"], pays: ["Per hour", "of use"], bars: [22, 27, 19, 28, 24, 26, 20, 25], gains: ["When the engine", "is used more"] },
  { title: ["Outcome", "contract"], pays: ["Per flight hour", "of thrust"], bars: [25, 25, 25, 25, 0, 25, 25, 25], gains: ["When the engine", "stays in the air"], mark: 4 },
] as { title: string[]; pays: string[]; bars: number[]; gains: string[]; mark?: number }[];

export function ServitizationLadder() {
  const left = 112;
  const colW = 172;
  const chartTop = 108;
  const chartBase = 204;
  const k = (chartBase - chartTop - 14) / 100;
  const bw = 12;
  const step = 18;

  return (
    <Frame
      width={800}
      height={300}
      label="Four engine-maker value propositions from left to right. Equipment sale: the airline pays per engine, revenue is one large sale followed by occasional spare-part spikes, and the maker gains when spare parts break, including a spike when the engine breaks down. Maintenance contract: the airline pays per engine plus a yearly fee, revenue is a sale followed by a steady fee, and the maker gains when the contract renews. Usage-based subscription: the airline pays per hour of use, revenue varies each period, and the maker gains when the engine is used more. Outcome contract, as in Rolls-Royce Power-by-the-Hour: the airline pays per flight hour of thrust, revenue is steady, and a breakdown drops that period's revenue to zero, so the maker gains when the engine stays in the air."
    >
      <T x={0} y={74} weight={600} fill={INK}>Airline pays</T>
      <T x={0} y={chartBase - 40} weight={600} fill={INK}>Revenue to</T>
      <T x={0} y={chartBase - 24} weight={600} fill={INK}>the maker</T>
      <T x={0} y={chartBase - 8} weight={600} fill={INK}>over time</T>
      <T x={0} y={262} weight={600} fill={INK}>Maker gains</T>

      {SERVICE.map((s, i) => {
        const x = left + i * colW;
        const green = i === SERVICE.length - 1;
        const barX = (j: number) => x + j * step;
        return (
          <g key={s.title.join(" ")}>
            <T x={x} y={22} size={13} weight={600} fill={green ? SIGNAL : INK}>{s.title[0]}</T>
            <T x={x} y={39} size={13} weight={600} fill={green ? SIGNAL : INK}>{s.title[1]}</T>
            {s.pays.map((line, li) => (
              <T key={line} x={x} y={74 + li * 16} fill={INK}>{line}</T>
            ))}
            {s.bars.map((v, j) => {
              const h = r2(v * k);
              return v > 0 ? (
                <rect key={j} x={barX(j)} y={r2(chartBase - h)} width={bw} height={h} fill={green ? SIGNAL : PAPER3} stroke={green ? SIGNAL : INK} strokeWidth={1} />
              ) : null;
            })}
            <line x1={x - 4} y1={chartBase} x2={x + step * 8} y2={chartBase} stroke={INK} strokeWidth={1} />
            {s.mark !== undefined ? (
              <T x={barX(s.mark) + bw / 2} y={chartBase + 16} anchor="middle" weight={600} fill={green ? SIGNAL : INK}>Breakdown</T>
            ) : null}
            <T x={x} y={262} fill={INK}>{s.gains[0]}</T>
            <T x={x} y={278} fill={INK}>{s.gains[1]}</T>
            {i < SERVICE.length - 1 ? <Arrow x1={x + colW - 26} y1={30} x2={x + colW - 10} y2={30} color={INK3} w={1} s={5} /> : null}
          </g>
        );
      })}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Where Durable Advantage Accrues in the AI Product Stack: thin wrappers sit
   directly on shared foundation model APIs and are copied, while a
   defensible product stacks proprietary data loops, workflow integration and
   trusted distribution on the same base.
   -------------------------------------------------------------------------- */

export function AIStack() {
  const baseY = 196;
  const layers = [
    { name: "Proprietary domain data loops", fill: "#E8F0EC" },
    { name: "System-of-record workflow integration", fill: SIGNAL_SOFT },
    { name: "Trusted brand distribution", fill: "#C8DCD2" },
  ];
  const lh = 50;
  const sx = 352;
  const sw = 300;

  return (
    <Frame
      width={800}
      height={244}
      label="A product stack on a shared base layer of foundation model APIs, which every rival can call. On the left, three identical thin wrappers sit directly on the base. On the right, a defensible product stacks three layers on the same base: proprietary domain data loops, then system-of-record workflow integration, then trusted brand distribution at the top. An arrow beside the stack shows defensibility rising from the base to the top."
    >
      <rect x={40} y={baseY} width={640} height={40} fill={PAPER3} stroke={INK} strokeWidth={LINE.outline} />
      <T x={360} y={baseY + 25} anchor="middle" size={13} weight={600} fill={INK}>Foundation model APIs</T>

      {[0, 1, 2].map((i) => (
        <rect key={i} x={64 + i * 86} y={baseY - 16} width={74} height={16} fill={COUNTER_SOFT} stroke={COUNTER} strokeWidth={LINE.outline} />
      ))}
      <T x={64 + 117} y={baseY - 28} anchor="middle" weight={600} fill={COUNTER}>Thin wrappers</T>

      {layers.map((l, i) => {
        const y = baseY - (i + 1) * lh;
        return (
          <g key={l.name}>
            <rect x={sx} y={y} width={sw} height={lh} fill={l.fill} stroke={SIGNAL} strokeWidth={LINE.outline} />
            <T x={sx + sw / 2} y={y + lh / 2 + 4.5} anchor="middle" size={13} weight={600} fill={INK}>{l.name}</T>
          </g>
        );
      })}

      <Arrow x1={720} y1={baseY + 36} x2={720} y2={baseY - 3 * lh - 4} color={INK} w={LINE.outline} s={7} />
      <T x={720} y={baseY - 3 * lh - 18} anchor="middle" weight={600} fill={INK}>Defensibility</T>
    </Frame>
  );
}
