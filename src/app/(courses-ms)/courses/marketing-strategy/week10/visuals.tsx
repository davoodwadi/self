"use client";

import React, { useState } from "react";
import {
  BODY,
  COUNTER,
  COUNTER_SOFT,
  Frame,
  INK,
  INK3,
  LINE,
  PAPER,
  PAPER3,
  RULE,
  RULE2,
  SIGNAL,
  SIGNAL_SOFT,
  Slider,
  head,
  r2,
} from "../_visuals/kit";

const ink = { stroke: INK, strokeWidth: LINE.outline, strokeLinejoin: "round" as const };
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

/** A rotated axis name, centred on (x, y). */
function YName({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <text transform={`translate(${x} ${y}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={12.5} fontWeight={600} fill={INK}>
      {children}
    </text>
  );
}

/** Points along f between a and b, as "x y" pairs in plot space. */
function trace(f: (x: number) => number, a: number, b: number, px: (x: number) => number, py: (v: number) => number, step = 0.05) {
  const pts: string[] = [];
  const n = Math.max(1, Math.round(Math.abs(b - a) / step));
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    pts.push(`${r2(px(x))} ${r2(py(f(x)))}`);
  }
  return pts;
}

const money = (v: number) => `$${v.toFixed(1)}M`;

/* --------------------------------------------------------------------------
   Marginal Return Equalization Versus Proportional Budgeting. A $10M budget
   split between a large mature market (marginal profit 4.8e^(−x/2.5)) and a
   smaller growth market (3.2e^(−y/5)). The mature curve is read from the
   left, the growth curve from the right, so the area under each up to the
   divider is that market's incremental profit. The revenue-proportional
   split ($8M to $2M) earns $16.8M. Moving the divider to where the curves
   cross ($4M to $6M) earns $20.8M, 24% more from the same budget.
   -------------------------------------------------------------------------- */

const MM = (x: number) => 4.8 * Math.exp(-x / 2.5);
const MG = (x: number) => 3.2 * Math.exp(-(10 - x) / 5);
const GM = (s: number) => 12 * (1 - Math.exp(-s / 2.5));
const GG = (s: number) => 16 * (1 - Math.exp(-(10 - s) / 5));
const CROSS = (Math.log(4.8) - Math.log(3.2) + 2) / 0.6;

export function EquimarginalLab() {
  const [s, setS] = useState(8);
  const X0 = 96;
  const X1 = 736;
  const BASE = 236;
  const px = (x: number) => X0 + x * 64;
  const py = (v: number) => BASE - v * 39;
  const total = GM(s) + GG(s);
  const best = GM(CROSS) + GG(CROSS);
  const lost = best - total;
  const mVal = MM(s);
  const gVal = MG(s);
  const equal = Math.abs(mVal - gVal) < 0.06;

  const lo = Math.min(s, CROSS);
  const hi = Math.max(s, CROSS);
  const upper = s > CROSS ? MG : MM;
  const lower = s > CROSS ? MM : MG;
  const wedge = `M${trace(upper, lo, hi, px, py).join("L")}L${trace(lower, hi, lo, px, py).join("L")}Z`;
  const showWedgeLabel = Math.abs(s - CROSS) >= 3;
  const wx = s + (CROSS > s ? 1.1 : -1.1);
  // Left of the crossing the upper (mature) curve falls toward the label's right edge, so the label sits lower in the wedge.
  const wy = py(lower(wx) + (s < CROSS ? 0.42 : 0.5) * (upper(wx) - lower(wx)));

  return (
    <div>
      <Frame
        width={800}
        height={320}
        label={`A $10M marketing budget split between a mature market and a growth market. The mature market gets $${s}M and the growth market $${r2(10 - s)}M. The next dollar earns $${mVal.toFixed(2)} of profit in the mature market and $${gVal.toFixed(2)} in the growth market. Incremental profit from the budget is ${money(total)}. The best split, where the two marginal returns are equal, earns ${money(best)}.`}
      >
        <T x={X0} y={22} weight={600} fill={INK} size={14}>{`Incremental profit from the $10M budget: ${money(total)}`}</T>
        {equal ? (
          <T x={X1} y={22} anchor="end" weight={600} fill={SIGNAL} size={14}>Marginal returns equal</T>
        ) : null}

        {[1, 2, 3, 4].map((v) => (
          <line key={v} x1={X0} x2={X1} y1={py(v)} y2={py(v)} stroke={RULE} strokeWidth={LINE.hair} />
        ))}
        {[0, 1, 2, 3, 4].map((v) => (
          <T key={v} x={X0 - 8} y={py(v) + 4} anchor="end">{`$${v}`}</T>
        ))}
        <YName x={30} y={py(2.5)}>Profit from the next $1</YName>

        <path d={`M${px(0)} ${BASE}L${trace(MM, 0, s, px, py).join("L")}L${px(s)} ${BASE}Z`} fill={PAPER3} />
        <path d={`M${px(s)} ${BASE}L${trace(MG, s, 10, px, py).join("L")}L${px(10)} ${BASE}Z`} fill={SIGNAL_SOFT} />
        {Math.abs(s - CROSS) > 0.05 ? <path d={wedge} fill={COUNTER_SOFT} /> : null}

        <path d={`M${trace(MM, 0, 10, px, py).join("L")}`} fill="none" stroke={INK} strokeWidth={LINE.bold} />
        <path d={`M${trace(MG, 0, 10, px, py).join("L")}`} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} />
        <line x1={X0} x2={X0} y1={py(5)} y2={BASE} {...ink} />
        <line x1={X0} x2={X1} y1={BASE} y2={BASE} {...ink} />

        <T x={px(0.45)} y={py(4.3)} weight={600} fill={INK}>Mature market</T>
        <T x={X1 - 6} y={py(3.85)} anchor="end" weight={600} fill={SIGNAL}>Growth market</T>

        {showWedgeLabel ? (
          <g>
            <T x={px(wx)} y={wy - 3} anchor="middle" weight={600} fill={COUNTER}>Profit lost</T>
            <T x={px(wx)} y={wy + 12} anchor="middle" fill={INK}>{money(lost)}</T>
          </g>
        ) : null}

        {/* the divider */}
        <line x1={px(s)} x2={px(s)} y1={BASE} y2={py(Math.max(mVal, gVal)) - (Math.abs(mVal - gVal) < 0.45 ? 16 : 12)} stroke={INK} strokeWidth={LINE.outline} />
        <circle cx={px(s)} cy={py(mVal)} r={4.5} fill={INK} />
        <circle cx={px(s)} cy={py(gVal)} r={4.5} fill={SIGNAL} />
        {Math.abs(mVal - gVal) < 0.45 ? (
          // near the crossing the dots meet, so one label above the divider carries both values
          <T x={px(s)} y={py(Math.max(mVal, gVal)) - 22} anchor="middle" weight={600} fill={INK}>
            {`$${mVal.toFixed(2)} | `}
            <tspan fill={SIGNAL}>{`$${gVal.toFixed(2)}`}</tspan>
          </T>
        ) : (
          // each value sits on the side of the divider where its own curve falls away
          <g>
            <T x={px(s) + 9} y={py(mVal) - 10} weight={600} fill={INK}>{`$${mVal.toFixed(2)}`}</T>
            <T x={px(s) - 9} y={py(gVal) - 12} anchor="end" weight={600} fill={SIGNAL}>{`$${gVal.toFixed(2)}`}</T>
          </g>
        )}

        {/* the budget itself */}
        <T x={px(8)} y={262} anchor="middle">Revenue-proportional split</T>
        <rect x={X0} y={270} width={r2(px(s) - X0)} height={22} fill={PAPER3} {...ink} />
        <rect x={px(s)} y={270} width={r2(X1 - px(s))} height={22} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
        <line x1={px(8)} x2={px(8)} y1={266} y2={296} stroke={INK} strokeWidth={LINE.outline} strokeDasharray="3 3" />
        <T x={X0} y={311} fill={INK}>
          <tspan fontWeight={600}>Mature market</tspan>
          {` $${s}M`}
        </T>
        <T x={X1} y={311} anchor="end" fill={INK}>
          <tspan fontWeight={600} fill={SIGNAL}>Growth market</tspan>
          {` $${r2(10 - s)}M`}
        </T>
      </Frame>
      <Slider label="Budget to the mature market" value={s} min={1} max={9.5} step={0.5} onChange={setS} formatValue={(v) => `$${v}M`} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Concave Versus S-Shaped Marketing Response Functions. The same $12M is
   spread evenly over 1 to 10 cities. Under concave response, sales per city
   follow 10(1 − e^(−x/3)), so spreading keeps adding sales. Under S-shaped
   response, a logistic with its threshold near $3.5M per city, total sales
   peak at three cities and collapse toward zero at ten.
   -------------------------------------------------------------------------- */

const BUDGET = 12;
const concave = (x: number) => 10 * (1 - Math.exp(-x / 3));
const logistic = (x: number) => 1 / (1 + Math.exp(-1.6 * (x - 3.5)));
const sshape = (x: number) => (10 * (logistic(x) - logistic(0))) / (logistic(12) - logistic(0));
const fmt = (v: number) => (Number.isInteger(v) ? `${v}` : v.toFixed(1));

function ResponsePanel({ x0, title, f, n, threshold }: { x0: number; title: string; f: (x: number) => number; n: number; threshold?: boolean }) {
  const W = 288;
  const TOP = 52;
  const BASE = 232;
  const px = (x: number) => x0 + x * (W / 12);
  const py = (v: number) => BASE - v * 18;
  const each = BUDGET / n;
  const sales = f(each);
  return (
    <g>
      <T x={x0} y={22} weight={600} fill={INK} size={13.5}>{title}</T>
      {threshold ? (
        <g>
          <rect x={px(0)} y={TOP} width={r2(px(2.2) - px(0))} height={BASE - TOP} fill={PAPER3} />
          <T x={px(0)} y={44}>Threshold zone</T>
          <line x1={px(6)} x2={px(12)} y1={py(10)} y2={py(10)} stroke={INK} strokeWidth={LINE.hair} strokeDasharray="4 3" />
          <T x={px(6)} y={44}>Saturation ceiling</T>
        </g>
      ) : null}
      {[5, 10].map((v) => (
        <line key={v} x1={x0} x2={x0 + W} y1={py(v)} y2={py(v)} stroke={RULE} strokeWidth={LINE.hair} />
      ))}
      {[0, 5, 10].map((v) => (
        <T key={v} x={x0 - 8} y={py(v) + 4} anchor="end">{v === 0 ? "$0" : `$${v}M`}</T>
      ))}
      {[0, 4, 8, 12].map((v) => (
        <T key={v} x={px(v)} y={BASE + 17} anchor="middle">{v === 0 ? "$0" : `$${v}M`}</T>
      ))}
      <T x={x0 + W / 2} y={BASE + 36} anchor="middle" fill={INK}>Spend per city</T>
      <path d={`M${trace(f, 0, 12, px, py).join("L")}`} fill="none" stroke={INK} strokeWidth={LINE.bold} />
      <line x1={x0} x2={x0} y1={TOP - 4} y2={BASE} {...ink} />
      <line x1={x0} x2={x0 + W} y1={BASE} y2={BASE} {...ink} />
      <line x1={px(each)} x2={px(each)} y1={BASE} y2={py(sales)} stroke={SIGNAL} strokeWidth={LINE.outline} strokeDasharray="3 3" />
      <circle cx={px(each)} cy={py(sales)} r={5} fill={SIGNAL} />
      <T x={x0 + W / 2} y={292} anchor="middle" fill={INK}>{`Each city: spend $${fmt(each)}M, sales $${sales.toFixed(1)}M`}</T>
      <T x={x0 + W / 2} y={311} anchor="middle" weight={600} fill={SIGNAL} size={13.5}>{`Total across ${n} ${n === 1 ? "city" : "cities"}: $${(n * sales).toFixed(1)}M`}</T>
    </g>
  );
}

export function ResponseShapesLab() {
  const [n, setN] = useState(10);
  return (
    <div>
      <Frame
        width={800}
        height={322}
        label={`Two sales response curves, with a $12M budget spread evenly across ${n} ${n === 1 ? "city" : "cities"}, $${fmt(BUDGET / n)}M each. Under concave response each city sells $${concave(BUDGET / n).toFixed(1)}M, a total of $${(n * concave(BUDGET / n)).toFixed(1)}M. Under S-shaped response, with a threshold zone below about $2M and a saturation ceiling, each city sells $${sshape(BUDGET / n).toFixed(1)}M, a total of $${(n * sshape(BUDGET / n)).toFixed(1)}M.`}
      >
        <YName x={22} y={142}>Sales per city</YName>
        <ResponsePanel x0={80} title="Concave response" f={concave} n={n} />
        <ResponsePanel x0={480} title="S-shaped response" f={sshape} n={n} threshold />
      </Frame>
      <Slider label="Cities sharing the $12M" value={n} min={1} max={10} step={1} onChange={setN} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   The Long and the Short of Marketing Investment. Five years of monthly
   sales. With balanced brand building plus activation, every year of brand
   investment lifts the baseline a step and activation adds short spikes on
   top. With pure activation, larger spikes sit on a baseline that erodes.
   -------------------------------------------------------------------------- */

const LS = { x0: 70, x1: 690, h: 92 };

function LsRow({ top, base, spike, color, soft, title, end }: { top: number; base: (t: number) => number; spike: number; color: string; soft: string; title: string; end: string }) {
  const bottom = top + LS.h;
  const px = (t: number) => r2(LS.x0 + (t / 60) * (LS.x1 - LS.x0));
  const py = (v: number) => r2(bottom - (v - 80) * (LS.h / 60));
  const bump = (t: number) => (t % 3 === 1 ? spike : t % 3 === 2 ? spike * 0.4 : 0);
  // Baseline, with crisp steps at year boundaries.
  const basePts: string[] = [];
  const salesPts: string[] = [];
  for (let t = 0; t <= 60; t++) {
    if (t > 0 && t % 12 === 0 && t < 60 && base(t) !== base(t - 0.001)) basePts.push(`${px(t)} ${py(base(t - 0.001))}`);
    basePts.push(`${px(t)} ${py(base(Math.min(t, 59.999)))}`);
    salesPts.push(`${px(t)} ${py(base(Math.min(t, 59.999)) + (t < 60 ? bump(t) : 0))}`);
  }
  return (
    <g>
      <T x={LS.x0} y={top - 12} weight={600} fill={color} size={13.5}>{title}</T>
      {[12, 24, 36, 48].map((t) => (
        <line key={t} x1={px(t)} x2={px(t)} y1={top} y2={bottom} stroke={RULE} strokeWidth={LINE.hair} />
      ))}
      <path d={`M${px(0)} ${bottom}L${basePts.join("L")}L${px(60)} ${bottom}Z`} fill={soft} />
      <line x1={LS.x0} x2={LS.x1} y1={py(100)} y2={py(100)} stroke={INK3} strokeWidth={LINE.hair} strokeDasharray="4 3" />
      <T x={LS.x0 - 8} y={py(100) + 4} anchor="end">100</T>
      <path d={`M${salesPts.join("L")}`} fill="none" stroke={color} strokeWidth={LINE.outline} strokeLinejoin="round" />
      <line x1={LS.x0} x2={LS.x0} y1={top} y2={bottom} {...ink} />
      <line x1={LS.x0} x2={LS.x1} y1={bottom} y2={bottom} {...ink} />
      <T x={LS.x1 + 8} y={py(base(59.999)) + 4} weight={600} fill={color}>{end}</T>
    </g>
  );
}

export function LongShortRows() {
  const px = (t: number) => r2(LS.x0 + (t / 60) * (LS.x1 - LS.x0));
  return (
    <Frame
      width={800}
      height={298}
      label="Five years of monthly sales under two budgets. With balanced brand building plus activation, the sales baseline steps up every year, from an index of 100 to 120, with small activation spikes each quarter. With pure short-term activation, quarterly spikes are larger but the baseline erodes from 100 to 88."
    >
      <LsRow top={44} base={(t) => 100 + 5 * Math.floor(t / 12)} spike={8} color={SIGNAL} soft={SIGNAL_SOFT} title="Balanced brand building plus activation" end="Baseline +20%" />
      <LsRow top={176} base={(t) => 100 - 12 * (t / 60)} spike={16} color={COUNTER} soft={COUNTER_SOFT} title="Pure short-term activation" end="Baseline −12%" />
      {[1, 2, 3, 4, 5].map((y) => (
        <T key={y} x={px(y * 12 - 6)} y={288} anchor="middle" fill={INK}>{`Year ${y}`}</T>
      ))}
      <YName x={22} y={157}>Sales index</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Triangulating Marketing Mix Modeling, Attribution, and Lift Experiments:
   three methods at the corners of one triangle. Randomized geo-lift and
   holdout experiments supply causal ground truth and calibrate the
   econometric model that sets macro budget splits. Attribution paces
   tactics day to day.
   -------------------------------------------------------------------------- */

function Card({ cx, cy, children }: { cx: number; cy: number; children: React.ReactNode }) {
  return (
    <g>
      <rect x={cx - 50} y={cy - 33} width={100} height={66} rx={3} fill={PAPER} {...ink} />
      {children}
    </g>
  );
}

function GeoGrid({ cx, cy }: { cx: number; cy: number }) {
  const pattern = [
    [1, 0, 1, 1, 0],
    [0, 1, 0, 1, 1],
    [1, 1, 0, 0, 1],
  ];
  return (
    <g>
      {pattern.map((row, r) =>
        row.map((on, c) => (
          <rect
            key={`${r}${c}`}
            x={cx - 41 + c * 17}
            y={cy - 20 + r * 14}
            width={14}
            height={11}
            fill={on ? SIGNAL_SOFT : PAPER3}
            stroke={on ? SIGNAL : INK3}
            strokeWidth={1}
          />
        )),
      )}
    </g>
  );
}

function MixChart({ cx, cy }: { cx: number; cy: number }) {
  const xs = [0, 1, 2, 3, 4, 5, 6, 7];
  const baseV = [8, 9, 8, 10, 9, 11, 10, 11];
  const topV = [14, 19, 13, 21, 15, 24, 17, 22];
  const px = (i: number) => r2(cx - 36 + i * 10.3);
  const py = (v: number) => r2(cy + 22 - v * 1.6);
  const band = (lo: number[], hi: number[]) => `M${xs.map((i) => `${px(i)} ${py(hi[i])}`).join("L")}L${[...xs].reverse().map((i) => `${px(i)} ${py(lo[i])}`).join("L")}Z`;
  return (
    <g>
      <path d={band(xs.map(() => 0), baseV)} fill={RULE2} />
      <path d={band(baseV, topV)} fill={PAPER3} />
      <path d={`M${xs.map((i) => `${px(i)} ${py(topV[i])}`).join("L")}`} fill="none" stroke={INK} strokeWidth={1.1} />
      <path d={`M${cx - 38} ${cy - 22}V${cy + 22}H${cx + 38}`} fill="none" {...ink} strokeWidth={1.1} />
    </g>
  );
}

function TouchPath({ cx, cy }: { cx: number; cy: number }) {
  const xs = [cx - 34, cx - 16, cx + 2];
  return (
    <g>
      <line x1={xs[0]} x2={cx + 16} y1={cy} y2={cy} stroke={INK} strokeWidth={1.1} />
      {xs.map((x) => (
        <circle key={x} cx={x} cy={cy} r={6} fill={PAPER3} stroke={INK} strokeWidth={1.1} />
      ))}
      <g {...ink} strokeWidth={1.1}>
        <path d={`M${cx + 16} ${cy - 9}H${cx + 22}L${cx + 26} ${cy + 5}H${cx + 39}L${cx + 42} ${cy - 5}H${cx + 24}`} fill="none" strokeLinecap="round" />
        <circle cx={cx + 28} cy={cy + 10} r={2.4} fill={INK} />
        <circle cx={cx + 37} cy={cy + 10} r={2.4} fill={INK} />
      </g>
    </g>
  );
}

export function TriangulationTriangle() {
  const top = { x: 270, y: 86 };
  const left = { x: 112, y: 292 };
  const right = { x: 428, y: 292 };
  return (
    <Frame
      width={540}
      height={372}
      label="A triangle of three measurement methods. At the top, geo-lift and holdout experiments, which compare randomly chosen test and holdout regions, give causal ground truth. At the lower left, Marketing Mix Modeling sets macro budget splits, and the experiments calibrate it. At the lower right, multi-touch attribution paces tactics."
    >
      <line x1={top.x} y1={top.y} x2={left.x} y2={left.y} stroke={SIGNAL} strokeWidth={LINE.bold} />
      <line x1={top.x} y1={top.y} x2={right.x} y2={right.y} {...ink} />
      <line x1={left.x} y1={left.y} x2={right.x} y2={right.y} {...ink} />
      <T x={178} y={182} anchor="end" weight={600} fill={SIGNAL}>Calibrate</T>

      <T x={top.x} y={24} anchor="middle" weight={600} fill={INK} size={13}>Geo-lift and holdout experiments</T>
      <T x={top.x} y={41} anchor="middle" fill={INK}>Causal ground truth</T>
      <Card cx={top.x} cy={top.y}>
        <GeoGrid cx={top.x} cy={top.y} />
      </Card>

      <Card cx={left.x} cy={left.y}>
        <MixChart cx={left.x} cy={left.y} />
      </Card>
      <T x={left.x} y={344} anchor="middle" weight={600} fill={INK} size={13}>Marketing Mix Modeling</T>
      <T x={left.x} y={361} anchor="middle" fill={INK}>Macro budget splits</T>

      <Card cx={right.x} cy={right.y}>
        <TouchPath cx={right.x - 4} cy={right.y} />
      </Card>
      <T x={right.x} y={344} anchor="middle" weight={600} fill={INK} size={13}>Multi-touch attribution</T>
      <T x={right.x} y={361} anchor="middle" fill={INK}>Tactical pacing</T>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Shifting Spend From Impression Buying to Structured Infrastructure and
   Authority: the same budget before and after reallocation. Display
   banners and generic SEO content shrink from 65% to 15%, while brand
   building, third-party validation and B2A catalog infrastructure grow
   from 35% to 85%.
   -------------------------------------------------------------------------- */

const SLICES: { name: [string, string]; today: number; after: number; fill: string }[] = [
  { name: ["Brand", "building"], today: 22, after: 35, fill: SIGNAL },
  { name: ["Third-party", "validation"], today: 8, after: 25, fill: "rgba(29, 92, 69, 0.45)" },
  { name: ["B2A catalog", "and APIs"], today: 5, after: 25, fill: SIGNAL_SOFT },
  { name: ["Generic SEO", "content"], today: 25, after: 5, fill: PAPER3 },
  { name: ["Display", "banners"], today: 40, after: 10, fill: RULE2 },
];

const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: r2(cx + r * Math.sin(a)), y: r2(cy - r * Math.cos(a)) };
};

function Pie({ cx, cy, field }: { cx: number; cy: number; field: "today" | "after" }) {
  const R = 82;
  const starts = SLICES.map((_, i) => SLICES.slice(0, i).reduce((sum, s) => sum + (s[field] / 100) * 360, 0));
  return (
    <g>
      {SLICES.map((s, i) => {
        const sweep = (s[field] / 100) * 360;
        const a0 = starts[i];
        const a1 = a0 + sweep;
        const p0 = polar(cx, cy, R, a0);
        const p1 = polar(cx, cy, R, a1);
        const mid = (a0 + a1) / 2;
        const e = polar(cx, cy, R, mid);
        const l = polar(cx, cy, R + 16, mid);
        const sin = Math.sin((mid * Math.PI) / 180);
        // Slices near the top or bottom get a centred label above or below the pie.
        const vertical = Math.abs(sin) < 0.35;
        const below = Math.cos((mid * Math.PI) / 180) < 0;
        const anchor = vertical ? "middle" : sin >= 0 ? "start" : "end";
        const y1 = vertical ? (below ? cy + R + 22 : cy - R - 26) : l.y - 8;
        const tip = vertical
          ? { x: l.x, y: below ? y1 - 13 : y1 + 19 }
          : { x: r2(l.x + (sin >= 0 ? -3 : 3)), y: r2(l.y - 4) };
        return (
          <g key={s.name.join(" ")}>
            <path d={`M${cx} ${cy}L${p0.x} ${p0.y}A${R} ${R} 0 ${sweep > 180 ? 1 : 0} 1 ${p1.x} ${p1.y}Z`} fill={s.fill} stroke={PAPER} strokeWidth={1.5} />
            <line x1={e.x} y1={e.y} x2={tip.x} y2={r2(tip.y)} stroke={INK3} strokeWidth={LINE.hair} />
            <T x={l.x} y={r2(y1)} anchor={anchor} fill={INK}>{s.name[0]}</T>
            <T x={l.x} y={r2(y1 + 15)} anchor={anchor} fill={INK}>
              {`${s.name[1]} `}
              <tspan fontWeight={600}>{`${s[field]}%`}</tspan>
            </T>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={R} fill="none" {...ink} />
    </g>
  );
}

export function BudgetPies() {
  return (
    <Frame
      width={800}
      height={292}
      label="Two pie charts of the same marketing budget. Today: display banners 40%, generic SEO content 25%, brand building 22%, third-party validation 8%, B2A catalog and APIs 5%. Reallocated: brand building 35%, third-party validation 25%, B2A catalog and APIs 25%, display banners 10%, generic SEO content 5%."
    >
      <T x={200} y={30} anchor="middle" weight={600} fill={INK} size={14}>Today</T>
      <T x={600} y={30} anchor="middle" weight={600} fill={INK} size={14}>Reallocated</T>
      <line x1={262} x2={520} y1={25} y2={25} {...ink} />
      <path d={head.right(528, 25, 7)} fill="none" {...ink} strokeLinecap="round" />
      <Pie cx={200} cy={160} field="today" />
      <Pie cx={600} cy={160} field="after" />
    </Frame>
  );
}
