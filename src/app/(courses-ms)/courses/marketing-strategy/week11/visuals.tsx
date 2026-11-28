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
  SIGNAL,
  SIGNAL_SOFT,
  Slider,
  head,
  r2,
  seeded,
} from "../_visuals/kit";
import { Person } from "../_visuals/objects";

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

/* --------------------------------------------------------------------------
   Assessing Cross-Border Friction With the CAGE Distance Framework. Two
   candidate export markets for a Canadian firm, scored 1 (low) to 5 (high)
   on each distance. Indonesia has ten times Australia's population but
   more than twice its total distance.
   -------------------------------------------------------------------------- */

const CAGE = [
  { name: "Cultural", drivers: "Language, norms, dietary rules", a: 1, b: 4, ra: "Australia: English, similar norms", rb: "Indonesia: Bahasa, halal norms" },
  { name: "Administrative", drivers: "Tariffs, standards, data rules", a: 1, b: 4, ra: "CPTPP partner, familiar rules", rb: "Halal certification, import licensing" },
  { name: "Geographic", drivers: "Shipping, climate, cold chain", a: 4, b: 5, ra: "Long sea route, modern cold chain", rb: "17,000 islands, patchy cold chain" },
  { name: "Economic", drivers: "Incomes, retail channels", a: 1, b: 4, ra: "High incomes, two big grocers", rb: "Lower incomes, small street shops" },
];

export function CageChart() {
  const X0 = 250;
  const px = (v: number) => X0 + v * 60;
  const rowY = (i: number) => 60 + i * 56;
  const totA = CAGE.reduce((s, r) => s + r.a, 0);
  const totB = CAGE.reduce((s, r) => s + r.b, 0);
  return (
    <Frame
      width={800}
      height={342}
      label={`CAGE distance from Canada for two candidate markets, scored 1 (low) to 5 (high). Cultural: Australia 1, Indonesia 4. Administrative: Australia 1, Indonesia 4. Geographic: Australia 4, Indonesia 5. Economic: Australia 1, Indonesia 4. Total distance: Australia ${totA} of 20, Indonesia ${totB} of 20. Population: Australia 27 million, Indonesia 281 million.`}
    >
      <T x={X0} y={24} weight={600} fill={INK} size={13.5}>Distance from Canada</T>
      {[1, 2, 3, 4, 5].map((v) => (
        <g key={v}>
          <line x1={px(v)} x2={px(v)} y1={36} y2={250} stroke={RULE} strokeWidth={LINE.hair} />
          <T x={px(v)} y={266} anchor="middle">{v}</T>
        </g>
      ))}
      <T x={px(2.5)} y={283} anchor="middle" fill={INK}>Distance score, 1 low to 5 high</T>
      {CAGE.map((r, i) => {
        const y = rowY(i);
        return (
          <g key={r.name}>
            <T x={24} y={y - 3} weight={600} fill={INK} size={14}>{r.name}</T>
            <T x={24} y={y + 14}>{r.drivers}</T>
            <rect x={X0} y={y - 16} width={r2(px(r.a) - X0)} height={13} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
            <rect x={X0} y={y + 2} width={r2(px(r.b) - X0)} height={13} fill={COUNTER_SOFT} stroke={COUNTER} strokeWidth={LINE.outline} />
            <T x={px(r.a) + 7} y={y - 5} weight={600} fill={SIGNAL}>{r.a}</T>
            <T x={px(r.b) + 7} y={y + 13} weight={600} fill={COUNTER}>{r.b}</T>
            <T x={584} y={y - 5} fill={SIGNAL}>{r.ra}</T>
            <T x={584} y={y + 13} fill={COUNTER}>{r.rb}</T>
          </g>
        );
      })}
      <line x1={X0} x2={X0} y1={36} y2={250} {...ink} />
      <line x1={24} x2={776} y1={294} y2={294} stroke={RULE} strokeWidth={LINE.hair} />
      <T x={24} y={313} weight={600} fill={INK}>Total distance</T>
      <T x={X0} y={313} weight={600} fill={SIGNAL}>{`Australia ${totA} of 20`}</T>
      <T x={430} y={313} weight={600} fill={COUNTER}>{`Indonesia ${totB} of 20`}</T>
      <T x={24} y={332} weight={600} fill={INK}>Population</T>
      <T x={X0} y={332} fill={SIGNAL}>Australia 27 million</T>
      <T x={430} y={332} fill={COUNTER}>Indonesia 281 million</T>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Sequencing International Market Entry Modes: a staircase. Each step up
   commits more capital and risk and buys more control and margin.
   -------------------------------------------------------------------------- */

function Container({ cx, ground }: { cx: number; ground: number }) {
  const x = cx - 27;
  const y = ground - 26;
  return (
    <g {...ink}>
      <rect x={x} y={y} width={54} height={26} fill={PAPER3} />
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <line key={i} x1={x + i * 7.7} x2={x + i * 7.7} y1={y + 4} y2={y + 22} strokeWidth={0.8} />
      ))}
    </g>
  );
}

function Licence({ cx, ground }: { cx: number; ground: number }) {
  const x = cx - 16;
  const y = ground - 40;
  return (
    <g {...ink}>
      <rect x={x} y={y} width={32} height={40} fill={PAPER} />
      {[9, 15, 21].map((d) => (
        <line key={d} x1={x + 6} x2={x + 26} y1={y + d} y2={y + d} stroke={INK3} strokeWidth={LINE.hair} />
      ))}
      <path d={`M${x + 22} ${y + 34}l-3 8M${x + 24} ${y + 34}l3 8`} fill="none" />
      <circle cx={x + 23} cy={y + 31} r={5} fill={PAPER3} />
    </g>
  );
}

function TwoHouses({ cx, ground }: { cx: number; ground: number }) {
  return (
    <g {...ink}>
      <path d={`M${cx - 28} ${ground}V${ground - 24}L${cx - 14} ${ground - 36}L${cx} ${ground - 24}V${ground}Z`} fill={PAPER} />
      <path d={`M${cx} ${ground}V${ground - 24}L${cx + 14} ${ground - 36}L${cx + 28} ${ground - 24}V${ground}Z`} fill={PAPER3} />
      <rect x={cx - 18} y={ground - 12} width={8} height={12} fill={PAPER3} />
      <rect x={cx + 10} y={ground - 12} width={8} height={12} fill={PAPER} />
    </g>
  );
}

function OwnPlant({ cx, ground }: { cx: number; ground: number }) {
  return (
    <g>
      <g {...ink}>
        <path d={`M${cx - 30} ${ground}V${ground - 22}L${cx - 15} ${ground - 30}V${ground - 22}L${cx} ${ground - 30}V${ground - 22}L${cx + 15} ${ground - 30}V${ground - 22}H${cx + 30}V${ground}Z`} fill={PAPER3} />
        <rect x={cx - 5} y={ground - 12} width={10} height={12} fill={PAPER} />
        <line x1={cx + 22} x2={cx + 22} y1={ground - 22} y2={ground - 46} />
      </g>
      <path d={`M${cx + 22} ${ground - 46}H${cx + 38}L${cx + 34} ${ground - 41}L${cx + 38} ${ground - 36}H${cx + 22}Z`} fill={SIGNAL} stroke={SIGNAL} strokeWidth={1} strokeLinejoin="round" />
    </g>
  );
}

const STEPS: { name: string; sub: string; Glyph: (p: { cx: number; ground: number }) => React.ReactElement }[] = [
  { name: "Exporting", sub: "Low capital, weak control", Glyph: Container },
  { name: "Licensing, franchising", sub: "Partner capital, quality risk", Glyph: Licence },
  { name: "Joint venture", sub: "Shared control, deadlocks", Glyph: TwoHouses },
  { name: "Wholly owned subsidiary", sub: "Full control, most capital", Glyph: OwnPlant },
];

export function EntryStaircase() {
  const BASE = 290;
  const W = 172;
  const X0 = 92;
  return (
    <Frame
      width={800}
      height={324}
      label="A staircase of four market entry modes. Moving right commits more capital and risk, and moving up gains more control and margin capture. Exporting needs low capital but gives weak control. Licensing and franchising use partner capital but risk quality. A joint venture shares control and risks deadlocks. A wholly owned subsidiary gives full control for the most capital."
    >
      {STEPS.map((s, i) => {
        const x = X0 + i * W;
        const top = BASE - (i + 1) * 48;
        return (
          <g key={s.name}>
            <rect x={x} y={top} width={W} height={BASE - top} fill={i === 3 ? SIGNAL_SOFT : PAPER3} {...ink} />
            <T x={x + W / 2} y={top + 19} anchor="middle" weight={600} fill={INK} size={13}>{s.name}</T>
            <T x={x + W / 2} y={top + 36} anchor="middle" fill={INK}>{s.sub}</T>
            <s.Glyph cx={x + W / 2} ground={top} />
          </g>
        );
      })}
      <line x1={72} x2={72} y1={BASE} y2={40} {...ink} />
      <path d={head.up(72, 34, 7)} fill="none" {...ink} strokeLinecap="round" />
      <YName x={54} y={170}>Control and margin capture</YName>
      <line x1={72} x2={782} y1={BASE} y2={BASE} {...ink} />
      <path d={head.right(788, BASE, 7)} fill="none" {...ink} strokeLinecap="round" />
      <T x={782} y={BASE + 22} anchor="end" weight={600} fill={INK}>Capital commitment and risk</T>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Managing Gray Markets and Parallel Imports. The same product sells for
   $60 in Country A. Shipping it to Country B and paying the tariff costs a
   broker $15, so any Country B price above $75 leaves a margin for
   unauthorized diversion. Inside the $60 to $75 corridor, it does not pay.
   -------------------------------------------------------------------------- */

const A_PRICE = 60;
const LANDING = 15;

function Shop({ cx, y }: { cx: number; y: number }) {
  const w = 64;
  const x = cx - w / 2;
  return (
    <g {...ink}>
      <rect x={x} y={y + 14} width={w} height={46} fill={PAPER} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${x - 3 + i * 14} ${y}H${x + 11 + i * 14}V${y + 12}Q${x + 4 + i * 14} ${y + 19} ${x - 3 + i * 14} ${y + 12}Z`} fill={i % 2 ? PAPER : PAPER3} />
      ))}
      <rect x={x + 8} y={y + 28} width={24} height={18} fill={PAPER3} />
      <rect x={x + 40} y={y + 30} width={14} height={30} fill={PAPER} />
    </g>
  );
}

function Tag({ x, y, price }: { x: number; y: number; price: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 13}L${x + 10} ${y}H${x + 62}V${y + 26}H${x + 10}Z`} fill={PAPER} {...ink} />
      <circle cx={x + 10} cy={y + 13} r={2.4} fill={INK} />
      <T x={x + 38} y={y + 18} anchor="middle" weight={600} fill={INK} size={14}>{price}</T>
    </g>
  );
}

function Crates({ x, y }: { x: number; y: number }) {
  return (
    <g {...ink} strokeWidth={1.1}>
      <rect x={x} y={y + 12} width={20} height={14} fill={PAPER3} />
      <rect x={x + 20} y={y + 12} width={20} height={14} fill={PAPER3} />
      <rect x={x + 10} y={y - 2} width={20} height={14} fill={PAPER3} />
    </g>
  );
}

export function GrayMarketLab() {
  const [b, setB] = useState(110);
  const margin = b - A_PRICE - LANDING;
  const pays = margin > 0;
  const X0 = 100;
  const k = 4.5;
  const px = (p: number) => r2(X0 + p * k);
  const BAR = 232;
  const endX = Math.max(px(b), px(A_PRICE + LANDING)) + 10;
  return (
    <div>
      <Frame
        width={800}
        height={300}
        label={`The same product sells for $60 through an authorized dealer in Country A and $${b} in Country B. A broker who buys in A pays $15 for shipping and tariff, a landed cost of $75. ${pays ? `Diverting stock to B earns the broker $${margin} per unit.` : "At this price gap, diverting stock to B earns the broker nothing."}`}
      >
        <T x={180} y={24} anchor="middle" weight={600} fill={INK} size={14}>Country A</T>
        <T x={620} y={24} anchor="middle" weight={600} fill={INK} size={14}>Country B</T>
        <line x1={400} x2={400} y1={10} y2={56} stroke={INK3} strokeWidth={LINE.outline} strokeDasharray="5 4" />
        <line x1={400} x2={400} y1={160} y2={196} stroke={INK3} strokeWidth={LINE.outline} strokeDasharray="5 4" />

        <Shop cx={150} y={58} />
        <Tag x={196} y={84} price="$60" />
        <T x={150} y={142} anchor="middle">Authorized dealer</T>
        <Shop cx={590} y={58} />
        <Tag x={636} y={84} price={`$${b}`} />
        <T x={590} y={142} anchor="middle">Authorized dealer</T>

        <g opacity={pays ? 1 : 0.3}>
          <Person cx={384} cy={96} s={0.9} />
          <Crates x={398} y={92} />
        </g>
        {pays ? (
          <g>
            <line x1={276} x2={510} y1={128} y2={128} stroke={COUNTER} strokeWidth={LINE.bold} />
            <path d={head.right(518, 128, 8)} fill="none" stroke={COUNTER} strokeWidth={LINE.bold} strokeLinecap="round" />
            <T x={400} y={150} anchor="middle" weight={600} fill={COUNTER}>Unauthorized broker</T>
          </g>
        ) : (
          <T x={400} y={150} anchor="middle" weight={600} fill={SIGNAL}>No profitable diversion</T>
        )}

        {/* the broker's economics on one price axis */}
        <rect x={px(0)} y={BAR} width={r2(px(A_PRICE) - px(0))} height={22} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
        <T x={r2((px(0) + px(A_PRICE)) / 2)} y={BAR + 15.5} anchor="middle" fill={INK}>Country A price $60</T>
        <rect x={px(A_PRICE)} y={BAR} width={r2(px(A_PRICE + LANDING) - px(A_PRICE))} height={22} fill={PAPER3} {...ink} />
        <T x={r2((px(A_PRICE) + px(A_PRICE + LANDING)) / 2)} y={BAR - 8} anchor="middle" fill={INK}>Shipping and tariff $15</T>
        {pays ? (
          <rect x={px(A_PRICE + LANDING)} y={BAR} width={r2(px(b) - px(A_PRICE + LANDING))} height={22} fill={COUNTER_SOFT} stroke={COUNTER} strokeWidth={LINE.outline} />
        ) : null}
        <line x1={px(b)} x2={px(b)} y1={BAR - 4} y2={BAR + 26} stroke={INK} strokeWidth={LINE.bold} />
        <T x={endX} y={BAR + 9} weight={600} fill={INK}>{`Country B price $${b}`}</T>
        <T x={endX} y={BAR + 25} weight={600} fill={pays ? COUNTER : SIGNAL}>{pays ? `Broker margin $${margin} per unit` : "No broker margin"}</T>

        <path d={`M${px(A_PRICE)} ${BAR + 32}V${BAR + 38}H${px(A_PRICE + LANDING)}V${BAR + 32}`} fill="none" stroke={INK} strokeWidth={LINE.outline} />
        <T x={r2((px(A_PRICE) + px(A_PRICE + LANDING)) / 2)} y={BAR + 55} anchor="middle" weight={600} fill={INK}>Price corridor</T>
      </Frame>
      <Slider label="Country B price" value={b} min={60} max={110} step={5} onChange={setB} formatValue={(v) => `$${v}`} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Closing the Attitude-Behavior Gap in Sustainable Positioning. A two-by-two
   of private buyer benefit against public environmental benefit. Dual
   benefit offerings reach the mainstream, while pure-sacrifice green
   products stall in a small niche.
   -------------------------------------------------------------------------- */

export function GreenMatrix() {
  const x0 = 66;
  const x1 = 526;
  const y0 = 14;
  const y1 = 374;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  return (
    <Frame
      width={540}
      height={404}
      label="A two-by-two matrix. Private buyer benefit runs up the vertical axis and public environmental benefit across the horizontal axis. Dual-benefit offerings, high on both, such as heat pumps, EVs and repairable outerwear, reach a crowd of mainstream buyers. Pure-sacrifice products, high in environmental benefit but low in private benefit, where buyers pay 30% more for lower performance, reach one buyer and stall under 5% share. Conventional offerings sit high in private benefit only, and the low-low corner offers neither benefit."
    >
      <rect x={mx} y={y0} width={x1 - mx} height={my - y0} fill={SIGNAL_SOFT} />
      <rect x={mx} y={my} width={x1 - mx} height={y1 - my} fill={COUNTER_SOFT} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" {...ink} />
      <line x1={mx} x2={mx} y1={y0} y2={y1} stroke={INK3} strokeWidth={LINE.hair} />
      <line x1={x0} x2={x1} y1={my} y2={my} stroke={INK3} strokeWidth={LINE.hair} />

      <T x={mx + 14} y={y0 + 26} weight={600} fill={SIGNAL} size={13.5}>Dual benefit</T>
      <T x={mx + 14} y={y0 + 44} fill={INK}>Heat pumps, EVs,</T>
      <T x={mx + 14} y={y0 + 60} fill={INK}>repairable outerwear</T>
      {[0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((c) => <Person key={`${r}${c}`} cx={mx + 30 + c * 33} cy={y0 + 100 + r * 36} s={0.55} />))}
      <T x={mx + 14} y={my - 10} weight={600} fill={SIGNAL}>Scales to the mainstream</T>

      <T x={mx + 14} y={my + 26} weight={600} fill={COUNTER} size={13.5}>Pure sacrifice</T>
      <T x={mx + 14} y={my + 44} fill={INK}>Pay 30% more for</T>
      <T x={mx + 14} y={my + 60} fill={INK}>lower performance</T>
      <Person cx={mx + 30} cy={my + 104} s={0.55} />
      <T x={mx + 54} y={my + 109} weight={600} fill={COUNTER}>Under 5% share</T>

      <T x={x0 + 14} y={y0 + 26} weight={600} fill={INK} size={13.5}>Conventional offerings</T>
      <T x={x0 + 14} y={my + 26} weight={600} fill={INK3} size={13.5}>Neither benefit</T>

      <T x={x0} y={y1 + 20} fill={INK}>Low</T>
      <T x={mx} y={y1 + 20} anchor="middle" weight={600} fill={INK}>Public environmental benefit</T>
      <T x={x1} y={y1 + 20} anchor="end" fill={INK}>High</T>
      <T x={x0 - 8} y={y1} anchor="end" fill={INK}>Low</T>
      <T x={x0 - 8} y={y0 + 10} anchor="end" fill={INK}>High</T>
      <YName x={30} y={my}>Private buyer benefit</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Auditing Country-of-Origin and Cultural Biases in AI Recommendations. The
   same category prompt is asked in each market's language, and every run
   returns a shortlist of three brands. The dot is the share of shortlist
   slots that go to domestic brands, with a 95% Wilson interval. The tick is
   those brands' local market share. With one run per prompt nothing can be
   told apart. With a hundred, representation gaps stand out (the repeated
   sampling logic of Wadi & Fredette, 2025). Rates are illustrative.
   -------------------------------------------------------------------------- */

const AUDIT = [
  { market: "United States", lang: "English prompt", p: 0.7, bench: 0.55 },
  { market: "France", lang: "French prompt", p: 0.2, bench: 0.4 },
  { market: "Germany", lang: "German prompt", p: 0.28, bench: 0.45 },
  { market: "Indonesia", lang: "Indonesian prompt", p: 0.08, bench: 0.45 },
];
const RUNS = [1, 2, 5, 10, 20, 50, 100, 200];

function wilson(hits: number, n: number) {
  const z = 1.96;
  const p = hits / n;
  const d = 1 + (z * z) / n;
  const c = (p + (z * z) / (2 * n)) / d;
  const h = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return { p, lo: Math.max(0, c - h), hi: Math.min(1, c + h) };
}

export function AuditLab() {
  const [ri, setRi] = useState(6);
  const runs = RUNS[ri];
  const X0 = 236;
  const X1 = 616;
  const px = (v: number) => r2(X0 + v * (X1 - X0));
  const rowY = (i: number) => 76 + i * 60;
  const rows = AUDIT.map((a, i) => {
    const rnd = seeded(7919 * (i + 1) + runs);
    const n = runs * 3;
    let hits = 0;
    for (let j = 0; j < n; j++) if (rnd() < a.p) hits++;
    const est = wilson(hits, n);
    // A gap counts as clear only when the interval stops visibly short of the benchmark tick.
    const clear = est.hi < a.bench - 0.015 || est.lo > a.bench + 0.015;
    return { ...a, ...est, clear, gap: Math.round((est.p - a.bench) * 100) };
  });
  return (
    <div>
      <Frame
        width={800}
        height={316}
        label={`An AI recommendation audit with ${runs} ${runs === 1 ? "run" : "runs"} per prompt, three brands per run. ${rows
          .map((r) => `${r.market}: domestic brands get ${Math.round(r.p * 100)}% of shortlist slots against a ${Math.round(r.bench * 100)}% local market share, ${r.clear ? `a gap of ${r.gap} points` : "gap not yet clear"}.`)
          .join(" ")}`}
      >
        <T x={X0} y={22} weight={600} fill={INK} size={13.5}>Share of AI shortlist slots going to domestic brands</T>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={px(v)} x2={px(v)} y1={36} y2={272} stroke={RULE} strokeWidth={LINE.hair} />
            <T x={px(v)} y={290} anchor="middle">{`${v * 100}%`}</T>
          </g>
        ))}
        {rows.map((r, i) => {
          const y = rowY(i);
          const tone = r.clear ? (r.gap < 0 ? COUNTER : INK) : INK3;
          return (
            <g key={r.market}>
              <T x={24} y={y - 2} weight={600} fill={INK} size={13.5}>{r.market}</T>
              <T x={24} y={y + 15}>{r.lang}</T>
              <line x1={px(r.bench)} x2={px(r.bench)} y1={y - 13} y2={y + 13} stroke={INK} strokeWidth={LINE.bold} />
              <line x1={px(r.lo)} x2={px(r.hi)} y1={y} y2={y} stroke={SIGNAL} strokeWidth={LINE.bold} />
              <line x1={px(r.lo)} x2={px(r.lo)} y1={y - 5} y2={y + 5} stroke={SIGNAL} strokeWidth={LINE.outline} />
              <line x1={px(r.hi)} x2={px(r.hi)} y1={y - 5} y2={y + 5} stroke={SIGNAL} strokeWidth={LINE.outline} />
              <circle cx={px(r.p)} cy={y} r={5} fill={SIGNAL} />
              <T x={640} y={y + 4.5} weight={r.clear ? 600 : 400} fill={tone}>
                {r.clear ? `${r.gap > 0 ? "Over" : "Under"} by ${Math.abs(r.gap)} points` : "Gap not yet clear"}
              </T>
              {i === 0 ? (
                <g>
                  <T x={px(r.bench)} y={y - 19} anchor="middle">Local market share</T>
                  <T x={px(r.p)} y={y + 28} anchor="middle" fill={SIGNAL}>AI shortlist share</T>
                </g>
              ) : null}
            </g>
          );
        })}
        <T x={px(0.5)} y={308} anchor="middle" fill={INK}>{`Three brands per run, ${runs} ${runs === 1 ? "run" : "runs"} per prompt, 95% intervals`}</T>
      </Frame>
      <Slider label="Runs per prompt" value={ri} min={0} max={RUNS.length - 1} step={1} onChange={setRi} formatValue={(v) => `${RUNS[v]}`} />
    </div>
  );
}
