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
  RULE,
  RULE2,
  SIGNAL,
  SIGNAL_SOFT,
  Slider,
  head,
  r2,
} from "../_visuals/kit";
import { Agent, Person } from "../_visuals/objects";

const ink = { stroke: INK, strokeWidth: LINE.outline, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const NUM = { fontVariantNumeric: "lining-nums tabular-nums" } as const;

function T({
  x,
  y,
  children,
  anchor = "start",
  size = 11.5,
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
    <text transform={`translate(${x} ${y}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={11.5} fontWeight={600} fill={INK}>
      {children}
    </text>
  );
}

const money = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(Math.round(v)).toLocaleString("en-US")}`;

/* --------------------------------------------------------------------------
   Acquisition, Expansion, and Retention Trade-Offs: prospects pass through
   the acquisition funnel into the customer base, where revenue per customer
   grows with tenure. Retained customers loop back in, churned ones leak out.
   -------------------------------------------------------------------------- */

export function AerPipeline() {
  const prospects: [number, number][] = [
    [34, 78], [62, 66], [90, 82], [118, 70], [46, 104], [76, 98], [104, 108], [130, 96],
    [32, 132], [60, 128], [90, 136], [120, 126], [48, 158], [78, 162], [108, 154],
  ];
  const base = { x: 286, y: 52, w: 268, h: 136 };
  const stacks = [1, 1, 2, 2, 3, 4];
  const bw = 24;
  const bh = 13;
  const cy = base.y + base.h - 18;

  return (
    <Frame
      width={800}
      height={208}
      label="A customer lifecycle pipeline. A pool of prospects narrows through the acquisition funnel into the active customer base. Inside the base, customers who stay longer buy more products, so revenue per customer grows: that is expansion. A loop on the right returns retained customers to the base, while churned customers leak out of it."
    >
      {/* Prospects */}
      <T x={82} y={40} anchor="middle" weight={600} fill={INK}>Prospects</T>
      {prospects.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={6} fill={PAPER} stroke={INK3} strokeWidth={LINE.outline} />
      ))}

      {/* Acquisition funnel */}
      <T x={212} y={40} anchor="middle" weight={600} fill={INK}>Acquisition</T>
      <path d="M164 58L260 98V142L164 182Z" fill={PAPER3} {...ink} />
      {[[184, 92], [184, 120], [184, 148], [210, 108], [210, 134], [238, 120]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={5} fill={i === 5 ? SIGNAL : PAPER} stroke={i === 5 ? SIGNAL : INK3} strokeWidth={LINE.outline} />
      ))}
      <Arrow x1={262} y1={120} x2={base.x - 4} y2={120} />

      {/* Customer base, with revenue per customer growing as products are added */}
      <rect x={base.x} y={base.y} width={base.w} height={base.h} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
      <T x={base.x + 12} y={base.y + 20} weight={600} fill={SIGNAL}>Expansion</T>
      <T x={base.x + 12} y={base.y + 36} fill={INK}>Revenue per customer grows</T>
      {stacks.map((n, i) => {
        const x = base.x + 34 + i * 40;
        return (
          <g key={i}>
            {Array.from({ length: n }, (_, k) => (
              <rect key={k} x={x - bw / 2} y={cy - 12 - (k + 1) * (bh + 2)} width={bw} height={bh} fill={PAPER} stroke={SIGNAL} strokeWidth={1} />
            ))}
            <circle cx={x} cy={cy} r={6.5} fill={SIGNAL} />
          </g>
        );
      })}

      {/* Retention loop */}
      <path d={`M${base.x + base.w} 74C622 74 622 128 ${base.x + base.w + 6} 128`} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} strokeLinecap="round" />
      <path d={head.left(base.x + base.w + 4, 128, 7)} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} strokeLinecap="round" strokeLinejoin="round" />
      <T x={628} y={98} weight={600} fill={SIGNAL}>Retention</T>
      <T x={628} y={114} fill={INK}>Customers stay</T>

      {/* Churn leakage */}
      <Arrow x1={base.x + base.w} y1={168} x2={690} y2={168} color={COUNTER} w={LINE.bold} s={7} />
      <T x={628} y={160} weight={600} fill={COUNTER}>Churn</T>
      {[[712, 160], [736, 176], [760, 162], [784, 178], [716, 186]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={6} fill={PAPER} stroke={COUNTER} strokeWidth={LINE.outline} />
      ))}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Formulating and Calculating Customer Lifetime Value: a waterfall of one
   customer's discounted cash flows. Acquisition cost comes first, then each
   year's retention-weighted margin, shrinking as survival and discounting
   compound. Students set retention and CAC and watch net CLV respond.
   -------------------------------------------------------------------------- */

const CLV = { x0: 58, x1: 470, y0: 40, y1: 330, lo: -300, hi: 430 };
const cy = (v: number) => r2(CLV.y1 - ((v - CLV.lo) / (CLV.hi - CLV.lo)) * (CLV.y1 - CLV.y0));

export function ClvLab() {
  const [ret, setRet] = useState(70);
  const [cac, setCac] = useState(120);
  const m = 100;
  const d = 0.1;
  const r = ret / 100;
  const q = r / (1 + d);
  const multiplier = r / (1 + d - r);
  const gross = m * multiplier;
  const net = gross - cac;

  const years = Array.from({ length: 12 }, (_, i) => m * Math.pow(q, i + 1));
  const later = gross - years.reduce((s, v) => s + v, 0);

  type Bar = { key: string; from: number; to: number; kind: "cost" | "year" | "net" };
  const bars: Bar[] = [{ key: "0", from: 0, to: -cac, kind: "cost" }];
  let run = -cac;
  [...years, later].forEach((v, i) => {
    bars.push({ key: i < 12 ? String(i + 1) : "13+", from: run, to: run + v, kind: "year" });
    run += v;
  });
  bars.push({ key: "Net", from: 0, to: net, kind: "net" });

  const pitch = (CLV.x1 - CLV.x0) / bars.length;
  const bw = 17;
  const bx = (i: number) => r2(CLV.x0 + pitch * i + (pitch - bw) / 2);
  const netX = bx(bars.length - 1);

  return (
    <div>
      <Frame
        width={480}
        height={368}
        label={`A waterfall of one customer's discounted cash flows with a $100 annual margin and a 10 percent discount rate. Acquisition cost of ${money(cac)} comes first, then each year's retention-weighted margin, shrinking each year. At ${ret} percent retention the margin multiplier is ${multiplier.toFixed(2)} times, so net CLV is ${money(net)}.`}
      >
        <T x={CLV.x0} y={16}>Annual margin $100, discount rate 10 percent</T>

        {[-200, -100, 0, 100, 200, 300, 400].map((v) => (
          <g key={v}>
            <line x1={CLV.x0} y1={cy(v)} x2={CLV.x1} y2={cy(v)} stroke={v === 0 ? INK : RULE} strokeWidth={v === 0 ? 1 : LINE.hair} />
            <T x={CLV.x0 - 6} y={cy(v) + 4} anchor="end">{money(v)}</T>
          </g>
        ))}

        <T x={CLV.x0 + 8} y={CLV.y0 + 14} weight={600} fill={SIGNAL}>{`Margin multiplier ${multiplier.toFixed(2)}×`}</T>

        {bars.map((b, i) => {
          const top = cy(Math.max(b.from, b.to));
          const h = Math.max(1, r2(Math.abs(cy(b.from) - cy(b.to))));
          const fill = b.kind === "cost" ? PAPER3 : b.kind === "net" ? (net >= 0 ? SIGNAL : PAPER3) : SIGNAL_SOFT;
          const stroke = b.kind === "cost" || (b.kind === "net" && net < 0) ? INK : SIGNAL;
          const next = bars[i + 1];
          return (
            <g key={b.key}>
              <rect x={bx(i)} y={top} width={bw} height={h} fill={fill} stroke={stroke} strokeWidth={1} />
              {next && next.kind === "year" ? (
                <line x1={bx(i) + bw} y1={cy(b.to)} x2={bx(i + 1)} y2={cy(b.to)} stroke={RULE2} strokeWidth={LINE.hair} />
              ) : null}
              <T x={r2(bx(i) + bw / 2)} y={CLV.y1 + 15} anchor="middle" weight={b.kind === "net" ? 600 : 400} fill={b.kind === "net" ? INK : INK3}>{b.key}</T>
            </g>
          );
        })}

        <T x={bx(0)} y={cy(-cac) + 15}>Acquisition cost</T>
        <T
          x={netX + bw}
          y={net >= 0 ? cy(net) - 8 : cy(net) + 16}
          anchor="end"
          weight={600}
          fill={net >= 0 ? SIGNAL : INK}
        >
          {`Net CLV ${money(net)}`}
        </T>

        <T x={r2((CLV.x0 + CLV.x1) / 2)} y={CLV.y1 + 33} anchor="middle" weight={600} fill={INK}>Year</T>
      </Frame>
      <Slider label="Annual retention" value={ret} min={50} max={90} onChange={setRet} formatValue={(v) => `${v}%`} labelWidth="8.5rem" />
      <Slider label="Acquisition cost" value={cac} min={50} max={250} step={10} onChange={setCac} formatValue={(v) => `$${v}`} labelWidth="8.5rem" />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Designing Profitable Loyalty Programs: a flat rebate pays the most to heavy
   buyers who would buy anyway, while tier thresholds pull shoppers sitting
   just below a tier up past it.
   -------------------------------------------------------------------------- */

function LoyaltyPanel({ x, kind }: { x: number; kind: "flat" | "tiered" }) {
  const P = { x0: x + 58, x1: x + 352, y0: 38, y1: 178 };
  const sx = (s: number) => r2(P.x0 + (s / 5000) * (P.x1 - P.x0));
  const sy = (v: number) => r2(P.y1 - (v / 260) * (P.y1 - P.y0));
  const strip = P.y1 + 56;
  const flat = kind === "flat";
  const color = flat ? COUNTER : SIGNAL;
  const tiers = [
    { at: 1000, to: 2500, v: 40, name: "Silver" },
    { at: 2500, to: 4000, v: 110, name: "Gold" },
    { at: 4000, to: 5000, v: 220, name: "Platinum" },
  ];
  const steps = `M${sx(0)} ${sy(0)}H${sx(1000)}V${sy(40)}H${sx(2500)}V${sy(110)}H${sx(4000)}V${sy(220)}H${sx(5000)}`;
  const flatDots = [300, 800, 1300, 1800, 2300, 2800, 3300, 3550, 3800, 4050, 4300, 4550, 4800];
  const stay = [250, 1550, 3000];
  const moves: [number, number][] = [[550, 1150], [2000, 2650], [3400, 4100]];

  return (
    <g>
      <T x={P.x0} y={18} size={13} weight={600} fill={color}>{flat ? "Flat 5 percent rebate" : "Tiered thresholds"}</T>

      {flat ? (
        <g>
          <path d={`M${sx(3200)} ${sy(0)}L${sx(3200)} ${sy(160)}L${sx(5000)} ${sy(250)}L${sx(5000)} ${sy(0)}Z`} fill={COUNTER_SOFT} />
          <line x1={sx(0)} y1={sy(0)} x2={sx(5000)} y2={sy(250)} stroke={COUNTER} strokeWidth={LINE.bold} />
          <T x={sx(3200) - 8} y={sy(206)} anchor="end" fill={INK}>Rebates to heavy buyers</T>
          <T x={sx(3200) - 8} y={sy(206) + 15} anchor="end" fill={INK}>who would buy anyway</T>
          {flatDots.map((s) => (
            <circle key={s} cx={sx(s)} cy={strip} r={5} fill={INK3} />
          ))}
        </g>
      ) : (
        <g>
          <path d={steps} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} strokeLinejoin="round" />
          {tiers.map((t) => (
            <T key={t.name} x={sx(t.at) + 5} y={sy(t.v) - 7} weight={600} fill={SIGNAL}>{t.name}</T>
          ))}
          {stay.map((s) => (
            <circle key={s} cx={sx(s)} cy={strip} r={5} fill={INK3} />
          ))}
          {moves.map(([a, b]) => (
            <g key={a}>
              <circle cx={sx(a)} cy={strip} r={5} fill={PAPER} stroke={INK3} strokeWidth={1} strokeDasharray="2 2" />
              <Arrow x1={sx(a) + 7} y1={strip} x2={sx(b) - 7} y2={strip} color={SIGNAL} w={1.25} s={5} />
              <circle cx={sx(b)} cy={strip} r={5} fill={SIGNAL} />
            </g>
          ))}
          <T x={sx(0)} y={strip + 24} fill={SIGNAL}>Shoppers consolidate spend to reach the next tier</T>
        </g>
      )}

      {/* axes */}
      <line x1={P.x0} y1={P.y1} x2={P.x1} y2={P.y1} stroke={INK} strokeWidth={1} />
      <line x1={P.x0} y1={P.y0} x2={P.x0} y2={P.y1} stroke={INK} strokeWidth={1} />
      {[0, 1000, 2000, 3000, 4000, 5000].map((s) => (
        <g key={s}>
          <line x1={sx(s)} y1={P.y1} x2={sx(s)} y2={P.y1 + 4} stroke={INK} strokeWidth={LINE.hair} />
          <T x={sx(s)} y={P.y1 + 17} anchor="middle">{money(s)}</T>
        </g>
      ))}
      {[0, 100, 200].map((v) => (
        <T key={v} x={P.x0 - 6} y={sy(v) + 4} anchor="end">{money(v)}</T>
      ))}
      <T x={r2((P.x0 + P.x1) / 2)} y={P.y1 + 36} anchor="middle" weight={600} fill={INK}>Annual spend with the firm</T>
      <YName x={x + 12} y={r2((P.y0 + P.y1) / 2)}>Reward</YName>
      <line x1={P.x0} y1={strip} x2={P.x1} y2={strip} stroke={RULE2} strokeWidth={LINE.hair} />
      <T x={P.x0 - 8} y={strip + 4} anchor="end" size={11} weight={600} fill={INK}>Shoppers</T>
    </g>
  );
}

export function LoyaltyDesigns() {
  return (
    <Frame
      width={800}
      height={268}
      label="Two loyalty designs plotted as reward against annual spend from $0 to $5,000. A flat 5 percent rebate rises in a straight line, so most of the money goes to heavy buyers who would buy anyway. A tiered design pays nothing below $1,000, then steps up at Silver, Gold and Platinum thresholds, and shoppers just below each threshold consolidate spend to reach the next tier."
    >
      <LoyaltyPanel x={0} kind="flat" />
      <line x1={400} y1={6} x2={400} y2={262} stroke={RULE2} strokeWidth={1} />
      <LoyaltyPanel x={420} kind="tiered" />
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   The Whale Curve of Cumulative Customer Profitability: customers ranked from
   most to least profitable. Cumulative profit climbs to 160 percent, then the
   loss-making tail pulls it back to the firm's final 100 percent.
   -------------------------------------------------------------------------- */

const WHALE: [number, number][] = [
  [0, 0], [5, 62], [10, 100], [15, 124], [20, 137], [25, 144], [30, 148.5], [40, 154], [50, 157],
  [60, 159], [70, 160], [76, 160], [80, 158], [85, 151], [90, 139], [95, 122], [100, 100],
];

export function WhaleCurve() {
  const P = { x0: 62, x1: 392, y0: 14, y1: 274 };
  const X = (u: number) => r2(P.x0 + (u / 100) * (P.x1 - P.x0));
  const Y = (v: number) => r2(P.y1 - (v / 190) * (P.y1 - P.y0));
  const pts = WHALE.map(([u, v]) => [X(u), Y(v)] as const);
  /* Catmull-Rom through the points, as cubic Beziers. */
  const path = (from: number, to: number) => {
    let d = `M${pts[from][0]} ${pts[from][1]}`;
    for (let i = from; i < to; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      d += `C${r2(p1[0] + (p2[0] - p0[0]) / 6)} ${r2(p1[1] + (p2[1] - p0[1]) / 6)} ${r2(p2[0] - (p3[0] - p1[0]) / 6)} ${r2(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  };
  const peak = 12;

  return (
    <Frame
      width={480}
      height={318}
      label="A whale curve. Customers are ranked from most to least profitable along the horizontal axis, and the vertical axis shows cumulative operating profit as a percentage of final firm profit. The top 20 percent of customers lift cumulative profit to about 140 percent, the middle customers add a little more to a peak of 160 percent, and the bottom 20 percent erode 60 points, so the curve falls back to 100 percent."
    >
      <rect x={X(0)} y={P.y0} width={X(20) - X(0)} height={P.y1 - P.y0} fill={SIGNAL_SOFT} />
      <rect x={X(80)} y={P.y0} width={X(100) - X(80)} height={P.y1 - P.y0} fill={COUNTER_SOFT} />
      <T x={X(10)} y={P.y0 + 16} anchor="middle" weight={600} fill={SIGNAL}>Top 20%</T>
      <T x={X(50)} y={P.y0 + 16} anchor="middle" weight={600} fill={INK}>Middle</T>
      <T x={X(90)} y={P.y0 + 16} anchor="middle" weight={600} fill={COUNTER}>Bottom 20%</T>

      {[50, 150].map((v) => (
        <line key={v} x1={P.x0} y1={Y(v)} x2={P.x1} y2={Y(v)} stroke={RULE} strokeWidth={LINE.hair} />
      ))}
      <line x1={P.x0} y1={Y(100)} x2={P.x1} y2={Y(100)} stroke={INK} strokeWidth={LINE.hair * 1.5} strokeDasharray="4 3" />
      <T x={X(48)} y={Y(100) - 7} anchor="middle" fill={INK}>Final firm profit</T>

      <path d={path(0, peak)} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold * 1.3} strokeLinecap="round" />
      <path d={path(peak, pts.length - 1)} fill="none" stroke={COUNTER} strokeWidth={LINE.bold * 1.3} strokeLinecap="round" />
      <circle cx={X(76)} cy={Y(160)} r={4} fill={INK} />
      <T x={X(76)} y={Y(160) - 10} anchor="middle" weight={600} fill={INK}>160%</T>
      <circle cx={X(100)} cy={Y(100)} r={4} fill={INK} />

      {/* the erosion from peak to final */}
      <line x1={X(100) + 12} y1={Y(160)} x2={X(100) + 12} y2={Y(100)} stroke={COUNTER} strokeWidth={1} />
      <path d={`M${X(100) + 8} ${Y(160)}H${X(100) + 16}M${X(100) + 8} ${Y(100)}H${X(100) + 16}`} stroke={COUNTER} strokeWidth={1} />
      <T x={X(100) + 22} y={Y(130) - 2} weight={600} fill={COUNTER}>60 points</T>
      <T x={X(100) + 22} y={Y(130) + 13} fill={COUNTER}>eroded</T>

      {/* axes */}
      <line x1={P.x0} y1={P.y1} x2={P.x1} y2={P.y1} stroke={INK} strokeWidth={1} />
      <line x1={P.x0} y1={P.y0} x2={P.x0} y2={P.y1} stroke={INK} strokeWidth={1} />
      {[0, 50, 100, 150].map((v) => (
        <T key={v} x={P.x0 - 6} y={Y(v) + 4} anchor="end">{`${v}%`}</T>
      ))}
      {[0, 20, 40, 60, 80, 100].map((u) => (
        <g key={u}>
          <line x1={X(u)} y1={P.y1} x2={X(u)} y2={P.y1 + 4} stroke={INK} strokeWidth={LINE.hair} />
          <T x={X(u)} y={P.y1 + 17} anchor="middle">{`${u}%`}</T>
        </g>
      ))}
      <T x={r2((P.x0 + P.x1) / 2)} y={P.y1 + 37} anchor="middle" weight={600} fill={INK}>Customers ranked from most to least profitable</T>
      <YName x={13} y={r2((P.y0 + P.y1) / 2)}>Cumulative operating profit</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Passive Inertia Versus Active Preference When AI Agents Replenish: the same
   policy renews four times. The person renews at whatever price arrives; the
   agent compares two rival quotes before each renewal and switches in Q3.
   -------------------------------------------------------------------------- */

export function RenewalTimelines() {
  const cols = [270, 396, 522, 648];
  const held = [40, 43, 46, 50];
  const rivals: [number, number][] = [[44, 45], [44, 46], [42, 45], [42, 47]];
  const pick = [0, 0, 1, 1];
  const k = 1.3;
  const humanBase = 112;
  const agentBase = 232;
  const bw = 20;

  const bar = (x: number, base: number, v: number, rival: boolean) => (
    <g>
      <rect x={x} y={r2(base - v * k)} width={bw} height={r2(v * k)} fill={rival ? COUNTER_SOFT : PAPER3} stroke={rival ? COUNTER : INK} strokeWidth={1} />
      <T x={x + bw / 2} y={r2(base - v * k - 6)} anchor="middle" fill={rival ? COUNTER : INK}>{`$${v}`}</T>
    </g>
  );

  return (
    <Frame
      width={800}
      height={270}
      label="Two renewal timelines over four quarters. A human buyer auto-renews the same policy each quarter as its price creeps from $40 to $43, $46 and $50, paying $179 in all. An AI agent compares the held policy with two rival quotes before each renewal: it keeps the policy in Q1 and Q2, switches to a $42 rival in Q3 when the held price reaches $46, and stays there in Q4, paying $167."
    >
      {cols.map((x, i) => (
        <g key={x}>
          <T x={x} y={16} anchor="middle" weight={600} fill={INK}>{`Q${i + 1}`}</T>
        </g>
      ))}

      {/* Human buyer */}
      <Person cx={30} cy={80} />
      <T x={64} y={76} weight={600} fill={INK}>Auto-renews</T>
      <T x={64} y={92}>Quiet price creep</T>
      <line x1={200} y1={humanBase} x2={710} y2={humanBase} stroke={INK} strokeWidth={1} />
      {cols.map((x, i) => (
        <g key={x}>{bar(x - bw / 2, humanBase, held[i], false)}</g>
      ))}
      <T x={796} y={humanBase - 4} anchor="end" weight={600} fill={INK}>$179 paid</T>

      <line x1={0} y1={140} x2={800} y2={140} stroke={RULE2} strokeWidth={1} />

      {/* AI agent */}
      <Agent cx={30} cy={198} />
      <T x={64} y={194} weight={600} fill={SIGNAL}>Re-benchmarks</T>
      <T x={64} y={210}>before each renewal</T>
      <line x1={200} y1={agentBase} x2={710} y2={agentBase} stroke={INK} strokeWidth={1} />
      {cols.map((x, i) => {
        const xs = [x - 46, x - 10, x + 26];
        const vals = [held[i], ...rivals[i]];
        return (
          <g key={x}>
            {vals.map((v, j) => (
              <g key={j}>{bar(xs[j], agentBase, v, j > 0)}</g>
            ))}
            <circle cx={xs[pick[i]] + bw / 2} cy={agentBase + 10} r={4} fill={SIGNAL} />
          </g>
        );
      })}
      <T x={cols[2]} y={agentBase + 30} anchor="middle" weight={600} fill={SIGNAL}>Switches</T>
      <T x={796} y={agentBase - 4} anchor="end" weight={600} fill={SIGNAL}>$167 paid</T>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Cohort Dashboards for Strategic Oversight: revenue retained by each
   acquisition quarter, month by month. Older cohorts improve as onboarding
   gets better; the three most recent cohorts decay faster.
   -------------------------------------------------------------------------- */

const COHORTS = [
  { name: "Q1 2024", floor: 0.52, tau: 3.2, months: 12, up: true },
  { name: "Q2 2024", floor: 0.58, tau: 3.4, months: 12, up: true },
  { name: "Q3 2024", floor: 0.64, tau: 3.6, months: 12, up: true },
  { name: "Q4 2024", floor: 0.69, tau: 3.8, months: 12, up: true },
  { name: "Q1 2025", floor: 0.73, tau: 4, months: 12, up: true },
  { name: "Q2 2025", floor: 0.64, tau: 3.2, months: 9, up: false },
  { name: "Q3 2025", floor: 0.55, tau: 2.6, months: 6, up: false },
  { name: "Q4 2025", floor: 0.46, tau: 2, months: 3, up: false },
];

export function CohortTable() {
  const left = 74;
  const cw = 56;
  const rh = 25;
  const top = 46;
  const value = (floor: number, tau: number, month: number) => Math.round(100 * (floor + (1 - floor) * Math.exp(-(month - 1) / tau)));
  const ups = COHORTS.filter((c) => c.up).length;
  const right = left + 12 * cw;

  return (
    <Frame
      width={870}
      height={top + COHORTS.length * rh + 6}
      label="A triangular cohort table of revenue retained, by acquisition quarter from Q1 2024 to Q4 2025 and by months since acquisition from 1 to 12. The five cohorts from Q1 2024 to Q1 2025 improve, keeping 52, 58, 64, 69 and then 73 percent of revenue by month 12 as onboarding gets better. The three recent cohorts from Q2 2025 to Q4 2025 degrade, falling faster than the cohorts before them at every month observed so far."
    >
      <T x={r2(left + 6 * cw)} y={14} anchor="middle" weight={600} fill={INK}>Revenue retained, by months since acquisition</T>
      <T x={0} y={36} weight={600} fill={INK}>Acquired</T>
      {Array.from({ length: 12 }, (_, i) => (
        <T key={i} x={left + i * cw + cw / 2} y={36} anchor="middle">{i + 1}</T>
      ))}

      {COHORTS.map((c, row) => {
        const y = top + row * rh;
        return (
          <g key={c.name}>
            <T x={0} y={y + 17} fill={INK}>{c.name}</T>
            {Array.from({ length: c.months }, (_, i) => {
              const v = value(c.floor, c.tau, i + 1);
              const t = Math.max(0, Math.min(1, (v - 40) / 60));
              return (
                <g key={i}>
                  <rect
                    x={left + i * cw + 1}
                    y={y + 1}
                    width={cw - 2}
                    height={rh - 2}
                    fill={c.up ? SIGNAL : COUNTER}
                    fillOpacity={r2(0.08 + 0.32 * t)}
                  />
                  <T x={left + i * cw + cw / 2} y={y + 17} anchor="middle" fill={INK}>{`${v}%`}</T>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* brackets naming the two groups */}
      {[
        { from: 0, to: ups, color: SIGNAL, lines: ["Improving", "onboarding"] },
        { from: ups, to: COHORTS.length, color: COUNTER, lines: ["Degrading", "recent cohorts"] },
      ].map((g) => {
        const y1 = top + g.from * rh + 4;
        const y2 = top + g.to * rh - 4;
        const mid = (y1 + y2) / 2;
        return (
          <g key={g.lines[0]}>
            <path d={`M${right + 6} ${y1}H${right + 12}V${y2}H${right + 6}`} fill="none" stroke={g.color} strokeWidth={1.25} />
            <T x={right + 20} y={r2(mid - 3)} weight={600} fill={g.color}>{g.lines[0]}</T>
            <T x={right + 20} y={r2(mid + 12)} fill={g.color}>{g.lines[1]}</T>
          </g>
        );
      })}
    </Frame>
  );
}
