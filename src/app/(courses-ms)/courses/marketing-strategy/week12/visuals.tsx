"use client";

import React from "react";
import { BODY, Frame, INK, INK3, LINE, PAPER3, RULE, RULE2, SIGNAL, SIGNAL_SOFT, head, headAlong, r2 } from "../_visuals/kit";

const NUM = { fontVariantNumeric: "lining-nums tabular-nums" } as const;

function T({
  x,
  y,
  children,
  anchor = "start",
  size = 12.5,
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

/* --------------------------------------------------------------------------
   How Market-Based Assets Drive Shareholder Value: the Srivastava, Shervani
   and Fahey bridge. Each row runs from a market-based asset to the cash-flow
   mechanism it works through, and draws that mechanism as cash flow by year
   without the asset (grey) and with it (green). The soft green area is the
   cash the asset adds.
   -------------------------------------------------------------------------- */

const BR = { x0: 470, step: 30, top: 40, row: 68, h: 54, v: 44 };
const bx = (t: number) => BR.x0 + (t - 1) * BR.step;
const rowTop = (i: number) => BR.top + i * BR.row;
const rowBase = (i: number) => rowTop(i) + BR.h;

/** A path through (t, v) points for one row, cash flow v from 0 to 1. */
function linePath(i: number, pts: [number, number][]) {
  return pts.map(([t, v], k) => `${k ? "L" : "M"}${r2(bx(t))} ${r2(rowBase(i) - v * BR.v)}`).join("");
}

/** The area between an upper and a lower curve sampled at the same years. */
function gapPath(i: number, upper: [number, number][], lower: [number, number][]) {
  return `${linePath(i, upper)}${linePath(i, [...lower].reverse()).replace(/^M/, "L")}Z`;
}

const samples = (from: number, to: number, f: (t: number) => number, dt = 0.25): [number, number][] => {
  const out: [number, number][] = [];
  for (let t = from; t <= to + 1e-9; t += dt) out.push([t, f(t)]);
  return out;
};

const ramp = (mid: number) => (t: number) => 0.9 / (1 + Math.exp(-1.4 * (t - mid)));
const SWING = [0.3, -0.22, 0.28, -0.3, 0.12, -0.26, 0.3, -0.12, 0.22, -0.3];
const HORIZON = 5.5;

const ROWS: {
  asset: [string, string];
  driver: [string, string];
  without: [number, number][];
  withA: [number, number][];
  gap?: [[number, number][], [number, number][]];
}[] = (() => {
  const r1w = samples(1, 10, ramp(5));
  const r1a = samples(1, 10, ramp(2.6));
  const r2w = samples(1, 10, (t) => 0.4 + 0.012 * (t - 1));
  const r2a = samples(1, 10, (t) => 0.7 + 0.018 * (t - 1));
  const r3w: [number, number][] = SWING.map((s, k) => [k + 1, 0.52 + s]);
  const r3a: [number, number][] = SWING.map((s, k) => [k + 1, 0.56 + s * 0.12]);
  const pre = (t: number) => 0.48 + 0.02 * (t - 1);
  const r4w = samples(1, 10, (t) => (t <= HORIZON ? pre(t) : pre(HORIZON) - 0.075 * (t - HORIZON)));
  const r4a = samples(1, 10, (t) => (t <= HORIZON ? pre(t) : pre(HORIZON) + 0.06 * (t - HORIZON)));
  const after = (pts: [number, number][]) => pts.filter(([t]) => t >= HORIZON - 1e-9);
  return [
    { asset: ["Brand trust,", "channel access"], driver: ["Accelerate", "cash flows"], without: r1w, withA: r1a, gap: [r1a, r1w] },
    { asset: ["Positioning, price", "premiums, referrals"], driver: ["Enhance", "cash-flow level"], without: r2w, withA: r2a, gap: [r2a, r2w] },
    { asset: ["Retention,", "switching barriers"], driver: ["Reduce volatility", "and vulnerability"], without: r3w, withA: r3a },
    { asset: ["Loyal, growing", "installed base"], driver: ["Increase long-run", "residual value"], without: r4w, withA: r4a, gap: [after(r4a), after(r4w)] },
  ];
})();

export function CashFlowBridge() {
  const last = ROWS.length - 1;
  const end4 = ROWS[last].withA[ROWS[last].withA.length - 1];
  return (
    <Frame
      width={800}
      height={320}
      label="Four market-based assets and the cash-flow mechanism each drives, drawn as cash flow by year without the asset and with it. Brand trust and channel access accelerate cash flows: the same level arrives about two years sooner. Positioning, price premiums and referrals enhance the cash-flow level in every year. Retention and switching barriers reduce volatility: cash flow stays steady instead of swinging. A loyal, growing installed base increases long-run residual value: after the forecast horizon, cash flow keeps growing instead of decaying."
    >
      <T x={24} y={22} weight={600} fill={INK} size={13}>Market-based asset</T>
      <T x={250} y={22} weight={600} fill={INK} size={13}>Cash-flow mechanism</T>
      <T x={bx(1)} y={22} weight={600} fill={INK} size={13}>Cash flow by year</T>

      {ROWS.map((r, i) => {
        const top = rowTop(i);
        const cy = top + 27;
        return (
          <g key={r.driver.join(" ")}>
            {i > 0 ? <line x1={24} x2={776} y1={top - 7} y2={top - 7} stroke={RULE} strokeWidth={LINE.hair} /> : null}
            <T x={24} y={cy - 3} fill={INK}>{r.asset[0]}</T>
            <T x={24} y={cy + 14} fill={INK}>{r.asset[1]}</T>
            <g stroke={INK} strokeWidth={LINE.outline} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1={170} x2={236} y1={cy + 5} y2={cy + 5} />
              <path d={head.right(238, cy + 5, 7)} />
            </g>
            <T x={250} y={cy - 3} weight={600} fill={INK} size={13.5}>{r.driver[0]}</T>
            <T x={250} y={cy + 14} weight={600} fill={INK} size={13.5}>{r.driver[1]}</T>

            {r.gap ? <path d={gapPath(i, r.gap[0], r.gap[1])} fill={SIGNAL_SOFT} /> : null}
            <line x1={bx(1)} x2={bx(10) + 12} y1={rowBase(i)} y2={rowBase(i)} stroke={INK} strokeWidth={LINE.hair} />
            <path d={linePath(i, r.without)} fill="none" stroke={INK3} strokeWidth={LINE.outline} strokeLinejoin="round" />
            <path d={linePath(i, r.withA)} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} strokeLinejoin="round" />
          </g>
        );
      })}

      {/* Direct labels for the two lines, set once in the first row. */}
      <T x={bx(3.2)} y={rowTop(0) + 12} anchor="end" weight={600} fill={SIGNAL}>With the asset</T>
      <T x={bx(5) + 6} y={rowBase(0) - 6} weight={600} fill={INK3}>Without</T>

      {/* The forecast horizon and the residual value beyond it. */}
      <line x1={bx(HORIZON)} x2={bx(HORIZON)} y1={rowTop(last) - 2} y2={rowBase(last)} stroke={INK} strokeWidth={LINE.hair} strokeDasharray="3 3" />
      <T x={bx(HORIZON) - 6} y={rowTop(last) + 10} anchor="end">Forecast horizon</T>
      <T x={bx(HORIZON) + 6} y={rowTop(last) + 10} weight={600} fill={SIGNAL}>Residual value</T>
      <g fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} strokeLinecap="round" strokeLinejoin="round">
        <line x1={bx(10)} y1={r2(rowBase(last) - end4[1] * BR.v)} x2={bx(10) + 9} y2={r2(rowBase(last) - (end4[1] + 0.018) * BR.v)} />
        <path d={headAlong(bx(10) + 10, r2(rowBase(last) - (end4[1] + 0.02) * BR.v), BR.step, -0.06 * BR.v, 7)} />
      </g>

      <T x={bx(1) - 8} y={rowBase(last) + 15} anchor="end">Year</T>
      {[1, 5, 10].map((t) => (
        <T key={t} x={bx(t)} y={rowBase(last) + 15} anchor="middle">{t}</T>
      ))}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Designing a Leading-Plus-Lagging Strategic Marketing Scorecard: a nine-metric
   board dashboard. Investments build the market-based assets that the leading
   indicators track, and those assets earn the financial value the lagging
   indicators report. Each tile carries the last ten quarters: three leading
   indicators turn down in quarter 3, and two financial indicators follow in
   quarter 7, four quarters (twelve months) later.
   -------------------------------------------------------------------------- */

const STEADY = (v: number) => [0, 0.02, 0, 0.01, 0.02, 0, 0.01, 0, 0.02, 0.01].map((d) => v + d);
const LEADING = [
  { name: "60-day cohort retention", value: "61%", line: [0.78, 0.8, 0.82, 0.7, 0.6, 0.52, 0.46, 0.42, 0.39, 0.37] },
  { name: "Price premium vs private labels", value: "+14%", line: STEADY(0.6) },
  { name: "Win rate in contested deals", value: "41%", line: STEADY(0.5) },
  { name: "Verified review velocity", value: "290 a month", line: [0.7, 0.72, 0.76, 0.64, 0.54, 0.47, 0.41, 0.37, 0.34, 0.32] },
  { name: "AI and human shortlist share", value: "19%", line: [0.64, 0.66, 0.7, 0.58, 0.49, 0.43, 0.38, 0.34, 0.32, 0.3] },
];
const LAGGING = [
  { name: "Organic revenue growth", value: "2.1%", line: [0.6, 0.61, 0.62, 0.64, 0.65, 0.67, 0.7, 0.58, 0.47, 0.39] },
  { name: "Pocket gross margin", value: "38%", line: STEADY(0.55) },
  { name: "CAC payback", value: "11 months", line: STEADY(0.45) },
  { name: "Net dollar retention", value: "97%", line: [0.7, 0.7, 0.71, 0.72, 0.72, 0.73, 0.76, 0.63, 0.53, 0.46] },
];
const INVEST = ["Brand building", "Onboarding, service", "Pricing, innovation", "Reviews, catalog data"];
const SC = { top: 50, bottom: 350, tileH: 52 };

function MetricTile({
  x,
  y,
  w,
  name,
  value,
  line,
  leading,
  turn,
}: {
  x: number;
  y: number;
  w: number;
  name: string;
  value: string;
  line: number[];
  leading: boolean;
  turn: number;
}) {
  const qx = (q: number) => x + 12 + ((q - 1) / 9) * (w - 24);
  const d = line.map((v, k) => `${k ? "L" : "M"}${r2(qx(k + 1))} ${r2(y + 48 - ((v - 0.3) / 0.55) * 22)}`).join("");
  return (
    <g>
      <rect x={x} y={y} width={w} height={SC.tileH} fill={leading ? SIGNAL_SOFT : PAPER3} />
      <T x={x + 12} y={y + 19} fill={INK}>{name}</T>
      <T x={x + w - 12} y={y + 19} anchor="end" weight={600} fill={INK} size={13.5}>{value}</T>
      <line x1={qx(turn)} x2={qx(turn)} y1={y + 25} y2={y + SC.tileH} stroke={INK} strokeWidth={LINE.hair} strokeDasharray="3 3" />
      <path d={d} fill="none" stroke={leading ? SIGNAL : INK} strokeWidth={LINE.outline} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
}

export function Scorecard() {
  const B = { x: 222, w: 276 };
  const C = { x: 536, w: 240 };
  const mid = (SC.top + SC.bottom) / 2;
  const bY = (k: number) => SC.top + k * ((SC.bottom - SC.top - SC.tileH) / (LEADING.length - 1));
  const cY = (k: number) => SC.top + k * ((SC.bottom - SC.top - SC.tileH) / (LAGGING.length - 1));
  const qx = (col: { x: number; w: number }, q: number) => col.x + 12 + ((q - 1) / 9) * (col.w - 24);
  const invY = (k: number) => SC.top + (k + 0.5) * ((SC.bottom - SC.top) / INVEST.length);
  return (
    <Frame
      width={800}
      height={376}
      label="A nine-metric board scorecard. Marketing investments in brand building, onboarding and service, pricing and innovation, and reviews and catalog data feed five leading asset indicators: 60-day cohort retention, price premium versus private labels, win rate in contested deals, verified review velocity, and AI and human shortlist share. These feed four lagging financial indicators: organic revenue growth, pocket gross margin, CAC payback, and net dollar retention. Over ten quarters, retention, review velocity and shortlist share turn down after quarter 3, while organic growth and net dollar retention turn down only after quarter 7, four quarters later."
    >
      <T x={24} y={22} weight={600} fill={INK} size={13}>Marketing investments</T>
      <T x={B.x} y={22} weight={600} fill={INK} size={13}>Leading asset indicators</T>
      <T x={C.x} y={22} weight={600} fill={INK} size={13}>Lagging financial indicators</T>

      {INVEST.map((name, k) => (
        <g key={name}>
          <T x={24} y={invY(k) + 4} fill={INK}>{name}</T>
          <line x1={178} y1={invY(k)} x2={190} y2={invY(k)} stroke={INK} strokeWidth={LINE.outline} />
        </g>
      ))}
      <g stroke={INK} strokeWidth={LINE.outline} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1={190} x2={190} y1={invY(0)} y2={invY(INVEST.length - 1)} />
        <line x1={190} x2={214} y1={mid} y2={mid} />
        <path d={head.right(216, mid, 7)} />
        <line x1={B.x + B.w + 6} x2={C.x - 8} y1={mid} y2={mid} />
        <path d={head.right(C.x - 6, mid, 7)} />
      </g>

      {LEADING.map((m, k) => (
        <MetricTile key={m.name} x={B.x} y={bY(k)} w={B.w} {...m} leading turn={3} />
      ))}
      {LAGGING.map((m, k) => (
        <MetricTile key={m.name} x={C.x} y={cY(k)} w={C.w} {...m} leading={false} turn={7} />
      ))}

      {/* Where each column turns down: quarter 3 for the leading indicators, quarter 7 for the financials. */}
      {[
        { col: B, q: 1 },
        { col: B, q: 3, bold: true },
        { col: B, q: 10 },
        { col: C, q: 1 },
        { col: C, q: 7, bold: true },
        { col: C, q: 10 },
      ].map(({ col, q, bold }) => (
        <T key={`${col.x}-${q}`} x={qx(col, q)} y={SC.bottom + 20} anchor="middle" weight={bold ? 600 : 400} fill={bold ? INK : INK3}>{`Q${q}`}</T>
      ))}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Unified Capstone Synthesis Matrix: the four first principles, each read
   across its core strategic problem, the course's analytical frameworks,
   the strategic levers, and what changes once AI agents choose for buyers.
   -------------------------------------------------------------------------- */

const MATRIX: { n: number; name: [string, string]; cells: string[][] }[] = [
  {
    n: 1,
    name: ["All customers", "differ"],
    cells: [
      ["One offer cannot", "fit every need", "or budget"],
      ["Needs-based STP,", "buying-center map"],
      ["Positioning,", "EVC price fences"],
      ["Proof points that", "humans and agents", "can both verify"],
    ],
  },
  {
    n: 2,
    name: ["All customers", "change"],
    cells: [
      ["Needs, loyalty and", "profit shift", "over time"],
      ["AER lifecycle,", "cohort CLV,", "whale curve"],
      ["Onboarding,", "retention,", "account pruning"],
      ["Renewal agents", "re-benchmark, so", "tenure must be earned"],
    ],
  },
  {
    n: 3,
    name: ["All competitors", "react"],
    cells: [
      ["Rivals copy or", "undercut visible", "advantages"],
      ["Five forces, VRIO,", "game theory"],
      ["Brand, review,", "network, service", "moats"],
      ["B2A channel moats:", "agent-readable", "catalogs, reviews"],
    ],
  },
  {
    n: 4,
    name: ["All resources", "are limited"],
    cells: [
      ["Budget, talent and", "attention are", "scarce"],
      ["MMM plus geo-lift,", "CAGE distance"],
      ["Equalize marginal", "returns, S-curve", "focus"],
      ["Fund agent channels", "on measured", "incremental lift"],
    ],
  },
];
const MX = { cols: [164, 314, 470, 626], agentX: 614, head: 50, top: 52, row: 66 };
const MATRIX_HEADS: [string, string][] = [
  ["Core strategic", "problem"],
  ["Analytical", "frameworks"],
  ["Strategic", "levers"],
  ["Agent-mediated", "markets"],
];

export function SynthesisMatrix() {
  const bottom = MX.top + MATRIX.length * MX.row;
  return (
    <Frame
      width={800}
      height={bottom + 6}
      label={`The four first principles read across core strategic problem, analytical frameworks, strategic levers, and agent-mediated markets. ${MATRIX.map(
        (r) => `Principle ${r.n}, ${r.name.join(" ")}: ${r.cells.map((c) => c.join(" ")).join(". ")}.`,
      ).join(" ")}`}
    >
      <rect x={MX.agentX} y={4} width={776 - MX.agentX} height={bottom - 2} fill={SIGNAL_SOFT} />
      <T x={24} y={22} weight={600} fill={INK} size={13}>First</T>
      <T x={24} y={38} weight={600} fill={INK} size={13}>principle</T>
      {MATRIX_HEADS.map((h, c) => (
        <g key={h.join(" ")}>
          <T x={MX.cols[c]} y={22} weight={600} fill={c === 3 ? SIGNAL : INK} size={13}>{h[0]}</T>
          <T x={MX.cols[c]} y={38} weight={600} fill={c === 3 ? SIGNAL : INK} size={13}>{h[1]}</T>
        </g>
      ))}
      <line x1={24} x2={776} y1={MX.head} y2={MX.head} stroke={INK} strokeWidth={LINE.outline} />
      {MATRIX.map((r, i) => {
        const top = MX.top + i * MX.row;
        return (
          <g key={r.n}>
            {i > 0 ? <line x1={24} x2={776} y1={top} y2={top} stroke={RULE2} strokeWidth={LINE.hair} /> : null}
            <T x={24} y={top + 21} weight={600} fill={INK} size={13}>{`Principle ${r.n}`}</T>
            <T x={24} y={top + 37} fill={INK}>{r.name[0]}</T>
            <T x={24} y={top + 53} fill={INK}>{r.name[1]}</T>
            {r.cells.map((lines, c) =>
              lines.map((l, k) => (
                <T key={`${c}-${k}`} x={MX.cols[c]} y={top + 21 + k * 16} fill={INK}>{l}</T>
              )),
            )}
          </g>
        );
      })}
    </Frame>
  );
}
