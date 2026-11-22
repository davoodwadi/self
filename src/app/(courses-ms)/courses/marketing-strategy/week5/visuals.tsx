"use client";

import React from "react";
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
  head,
  r2,
} from "../_visuals/kit";
import { Agent, Person } from "../_visuals/objects";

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

/** A square bracket under a span, opening upward, with its name beneath. */
function Brace({ x1, x2, y, children, color = INK }: { x1: number; x2: number; y: number; children: React.ReactNode; color?: string }) {
  return (
    <g>
      <path d={`M${x1} ${y - 6}V${y}H${x2}V${y - 6}`} fill="none" stroke={color} strokeWidth={1} />
      <T x={r2((x1 + x2) / 2)} y={y + 17} anchor="middle" weight={600} fill={color}>{children}</T>
    </g>
  );
}

/** Over-ear headphones centred on (cx, cy): a headband and two cups. About 28 wide at s = 1. */
function Phones({ cx, cy, s = 1, color = INK, fill = PAPER }: { cx: number; cy: number; s?: number; color?: string; fill?: string }) {
  return (
    <g transform={`translate(${r2(cx)} ${r2(cy)}) scale(${s})`} stroke={color} strokeWidth={r2(LINE.outline / s)} strokeLinejoin="round" strokeLinecap="round" fill={fill}>
      <path d="M-10 2V-1A10 10 0 0 1 10 -1V2" fill="none" />
      <rect x={-14} y={0} width={7} height={11} rx={2.5} />
      <rect x={7} y={0} width={7} height={11} rx={2.5} />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Customer-Based and Financial Brand Equity: brand knowledge (awareness and
   strong, favorable, unique associations) changes how customers respond
   against an identical unbranded product, and that response adds up to
   discounted incremental cash flows.
   -------------------------------------------------------------------------- */

export function BrandEquityChain() {
  const hub = { x: 46, y: 160 };
  const assoc: [string, number][] = [["Strong", 128], ["Favorable", 160], ["Unique", 192]];
  const bar0 = 362;
  const base = 84;
  const lift = 34;
  const rows = [
    { name: "Price paid", y: 54, gain: "Price premium" },
    { name: "Customers retained", y: 130, gain: "Higher retention" },
  ];
  const flows = Array.from({ length: 6 }, (_, i) => 26 / Math.pow(1.1, i));
  const total = flows.reduce((s, v) => s + v, 0);
  const wb = 200;
  const wk = 0.98;
  const fx = (i: number) => 578 + i * 24;
  const npvX = 742;

  return (
    <Frame
      width={800}
      height={276}
      label="A causal chain in three steps. Brand knowledge, made of awareness and strong, favorable and unique associations, changes how customers respond: compared with an identical unbranded product, the branded one earns a price premium and higher retention. That response produces incremental cash flow over the unbranded baseline in every year, which, discounted and summed, is the net present value. The first two steps are customer-based brand equity and the third is financial brand equity."
    >
      <T x={20} y={22} size={13} weight={600} fill={INK}>Brand knowledge</T>
      <T x={290} y={22} size={13} weight={600} fill={INK}>Customer response</T>
      <T x={578} y={22} size={13} weight={600} fill={INK}>Brand cash flows</T>

      {/* Brand knowledge: awareness, then an association network */}
      <T x={20} y={54} weight={600} fill={INK}>Awareness</T>
      <rect x={20} y={62} width={190} height={12} fill={PAPER3} stroke={INK} strokeWidth={1} />
      <rect x={20} y={62} width={152} height={12} fill={SIGNAL} />
      <rect x={20} y={62} width={190} height={12} fill="none" stroke={INK} strokeWidth={1} />
      <T x={20} y={106} weight={600} fill={INK}>Associations</T>
      {assoc.map(([name, y]) => (
        <g key={name}>
          <line x1={hub.x + 14} y1={hub.y} x2={128} y2={y} stroke={SIGNAL} strokeWidth={LINE.outline} />
          <circle cx={128} cy={y} r={5} fill={SIGNAL} />
          <T x={140} y={y + 4} fill={INK}>{name}</T>
        </g>
      ))}
      <path
        d={`M${hub.x - 16} ${hub.y - 18}H${hub.x + 16}V${hub.y + 2}Q${hub.x + 16} ${hub.y + 16} ${hub.x} ${hub.y + 22}Q${hub.x - 16} ${hub.y + 16} ${hub.x - 16} ${hub.y + 2}Z`}
        fill={SIGNAL_SOFT}
        stroke={SIGNAL}
        strokeWidth={LINE.outline}
      />
      <path d={`M${hub.x - 7} ${hub.y}L${hub.x - 1} ${hub.y + 6}L${hub.x + 8} ${hub.y - 6}`} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} strokeLinecap="round" strokeLinejoin="round" />

      <Arrow x1={232} y1={128} x2={278} y2={128} />

      {/* Customer response: branded against an identical unbranded product */}
      {rows.map((r) => (
        <g key={r.name}>
          <T x={290} y={r.y} weight={600} fill={INK}>{r.name}</T>
          <T x={290} y={r.y + 20}>Branded</T>
          <rect x={bar0} y={r.y + 10} width={base} height={13} fill={PAPER3} stroke={INK} strokeWidth={1} />
          <rect x={bar0 + base} y={r.y + 10} width={lift} height={13} fill={SIGNAL} stroke={SIGNAL} strokeWidth={1} />
          <T x={290} y={r.y + 40}>Unbranded</T>
          <rect x={bar0} y={r.y + 30} width={base} height={13} fill={PAPER3} stroke={INK} strokeWidth={1} />
          <line x1={bar0 + base} y1={r.y + 26} x2={bar0 + base} y2={r.y + 47} stroke={INK3} strokeWidth={LINE.hair} strokeDasharray="2 2" />
          <T x={bar0 + base + 6} y={r.y + 40} weight={600} fill={SIGNAL}>{r.gain}</T>
        </g>
      ))}

      <Arrow x1={528} y1={128} x2={566} y2={128} />

      {/* Brand cash flows: yearly increments over the unbranded baseline, discounted and summed */}
      <T x={578} y={54}>Discounted incremental cash flow</T>
      {flows.map((v, i) => {
        const before = flows.slice(0, i).reduce((s, u) => s + u, 0);
        const top = r2(wb - (before + v) * wk);
        const h = r2(v * wk);
        return (
          <g key={i}>
            <rect x={fx(i)} y={top} width={14} height={h} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={1} />
            {i < flows.length - 1 ? (
              <line x1={fx(i) + 14} y1={top} x2={fx(i + 1)} y2={top} stroke={RULE2} strokeWidth={LINE.hair} />
            ) : (
              <line x1={fx(i) + 14} y1={top} x2={npvX} y2={top} stroke={RULE2} strokeWidth={LINE.hair} />
            )}
            <T x={fx(i) + 7} y={wb + 15} anchor="middle">{i + 1}</T>
          </g>
        );
      })}
      <rect x={npvX} y={r2(wb - total * wk)} width={26} height={r2(total * wk)} fill={SIGNAL} />
      <line x1={572} y1={wb} x2={790} y2={wb} stroke={INK} strokeWidth={1} />
      <T x={fx(0)} y={wb + 30}>Year</T>
      <T x={npvX + 13} y={wb + 15} anchor="middle" weight={600} fill={INK}>Net present</T>
      <T x={npvX + 13} y={wb + 30} anchor="middle" weight={600} fill={INK}>value</T>

      <Brace x1={20} x2={520} y={250}>Customer-based brand equity</Brace>
      <Brace x1={572} x2={790} y={250}>Financial brand equity</Brace>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Branded House Versus House of Brands: the spectrum of brand architecture.
   The parent brand's presence in each product's name fades from left to
   right, from FedEx's divisions to Procter & Gamble's standalone brands.
   -------------------------------------------------------------------------- */

type Arch = {
  head: string;
  parent: string;
  kids: { lead: string; rest: string; parentFirst: boolean }[];
  link: { color: string; w: number; dash?: string };
  parentStyle: "solid" | "outline" | "faint";
};

const ARCH: Arch[] = [
  {
    head: "Branded House",
    parent: "FedEx",
    kids: [
      { lead: "FedEx", rest: " Express", parentFirst: true },
      { lead: "FedEx", rest: " Ground", parentFirst: true },
      { lead: "FedEx", rest: " Freight", parentFirst: true },
    ],
    link: { color: SIGNAL, w: 2.5 },
    parentStyle: "solid",
  },
  {
    head: "Sub-Brands",
    parent: "Apple",
    kids: [
      { lead: "Apple", rest: " Watch Ultra", parentFirst: true },
      { lead: "Apple", rest: " Pencil Pro", parentFirst: true },
      { lead: "Apple", rest: " TV", parentFirst: true },
    ],
    link: { color: SIGNAL, w: 1.5 },
    parentStyle: "solid",
  },
  {
    head: "Endorsed Brands",
    parent: "Marriott",
    kids: [
      { lead: "Courtyard", rest: " by Marriott", parentFirst: false },
      { lead: "Fairfield", rest: " by Marriott", parentFirst: false },
      { lead: "Residence Inn", rest: " by Marriott", parentFirst: false },
    ],
    link: { color: SIGNAL, w: 0.8 },
    parentStyle: "outline",
  },
  {
    head: "House of Brands",
    parent: "Procter & Gamble",
    kids: [
      { lead: "Tide", rest: "", parentFirst: false },
      { lead: "Pampers", rest: "", parentFirst: false },
      { lead: "Gillette", rest: "", parentFirst: false },
    ],
    link: { color: RULE2, w: 1, dash: "3 3" },
    parentStyle: "faint",
  },
];

export function ArchitectureSpectrum() {
  const kidY = [98, 136, 174];
  const kh = 28;

  return (
    <Frame
      width={800}
      height={262}
      label="The brand architecture spectrum in four columns. In a Branded House, FedEx is the master brand and every division carries its name: FedEx Express, FedEx Ground, FedEx Freight. With Sub-Brands, Apple adds a modifier: Apple Watch Ultra, Apple Pencil Pro, Apple TV. With Endorsed Brands, Marriott appears as a stamp after an independent name: Courtyard by Marriott, Fairfield by Marriott, Residence Inn by Marriott. In a House of Brands, Procter & Gamble stays in the background of Tide, Pampers and Gillette. The parent brand's link and presence fade from left to right. The left end offers scale efficiency and instant trust transfer, and the right end offers positioning flexibility and crisis insulation."
    >
      {ARCH.map((a, i) => {
        const cx = 100 + i * 200;
        const px = cx - 86;
        const trunk = cx - 72;
        const solid = a.parentStyle === "solid";
        const faint = a.parentStyle === "faint";
        return (
          <g key={a.head}>
            <T x={cx} y={20} anchor="middle" size={13} weight={600} fill={INK}>{a.head}</T>
            <line x1={trunk} y1={66} x2={trunk} y2={kidY[2] + kh / 2} stroke={a.link.color} strokeWidth={a.link.w} strokeDasharray={a.link.dash} />
            <rect
              x={px}
              y={36}
              width={172}
              height={30}
              fill={solid ? SIGNAL : PAPER}
              stroke={faint ? RULE2 : SIGNAL}
              strokeWidth={faint ? 1 : LINE.outline}
              strokeDasharray={faint ? "3 3" : undefined}
            />
            <T x={cx} y={56} anchor="middle" size={13} weight={600} fill={solid ? PAPER : faint ? INK3 : SIGNAL}>{a.parent}</T>
            {a.kids.map((k, j) => {
              const y = kidY[j];
              return (
                <g key={k.lead + j}>
                  <line x1={trunk} y1={y + kh / 2} x2={cx - 58} y2={y + kh / 2} stroke={a.link.color} strokeWidth={a.link.w} strokeDasharray={a.link.dash} />
                  <rect x={cx - 58} y={y} width={154} height={kh} fill={PAPER} stroke={INK} strokeWidth={1} />
                  <text x={cx - 50} y={y + 18} fontFamily={BODY} fontSize={11.5} style={NUM}>
                    {k.parentFirst ? (
                      <>
                        <tspan fontWeight={600} fill={SIGNAL}>{k.lead}</tspan>
                        <tspan fontWeight={600} fill={INK}>{k.rest}</tspan>
                      </>
                    ) : (
                      <>
                        <tspan fontWeight={600} fill={INK}>{k.lead}</tspan>
                        <tspan fontWeight={400} fill={SIGNAL}>{k.rest}</tspan>
                      </>
                    )}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      <g stroke={INK} strokeWidth={1} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1={22} y1={226} x2={778} y2={226} />
        <path d={head.left(20, 226, 7)} />
        <path d={head.right(780, 226, 7)} />
      </g>
      <T x={20} y={248} fill={INK}>Scale efficiency and instant trust transfer</T>
      <T x={780} y={248} anchor="end" fill={INK}>Positioning flexibility and crisis insulation</T>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Strategic Roles Inside a Multi-Brand Portfolio: each brand's bar is as
   tall as its contribution margin and as wide as its share of unit volume,
   so its area is the contribution it earns. Entry buyers graduate up to the
   crown jewel, and the flanker meets the discount rival at the low end.
   -------------------------------------------------------------------------- */

const ROLES = [
  { name: "Crown jewel", share: 15, margin: 42 },
  { name: "Cash cow", share: 45, margin: 28 },
  { name: "Entry gateway", share: 25, margin: 12 },
  { name: "Flanker", share: 15, margin: 5 },
];

export function PortfolioRoles() {
  const P = { x0: 62, x1: 392, y0: 70, y1: 300 };
  const X = (u: number) => r2(P.x0 + (u / 100) * (P.x1 - P.x0));
  const Y = (v: number) => r2(P.y1 - (v / 50) * (P.y1 - P.y0));
  let acc = 0;
  const bars = ROLES.map((r) => {
    const from = acc;
    acc += r.share;
    return { ...r, xa: X(from), xb: X(acc), mid: X(from + r.share / 2) };
  });
  const crown = bars[0];
  const entry = bars[2];
  const flank = bars[3];
  const arcFrom = { x: entry.mid, y: Y(entry.margin) - 22 };
  const arcTo = { x: crown.xa + 36, y: Y(crown.margin) - 24 };

  return (
    <Frame
      width={490}
      height={346}
      label="A brand portfolio map. Each brand is a bar whose height is its contribution margin and whose width is its share of unit volume, so its area is the contribution it earns. The crown jewel is narrow with a 42 percent margin. The cash cow is the widest bar at 28 percent, earning the most contribution in total. The entry gateway takes a quarter of volume at 12 percent, and its buyers graduate upward to the crown jewel. The flanker sits at the low end with a 5 percent margin, where it meets a discount rival."
    >
      {[10, 20, 30, 40, 50].map((v) => (
        <line key={v} x1={P.x0} y1={Y(v)} x2={P.x1} y2={Y(v)} stroke={RULE} strokeWidth={LINE.hair} />
      ))}

      {bars.map((b) => (
        <g key={b.name}>
          <rect x={b.xa} y={Y(b.margin)} width={r2(b.xb - b.xa)} height={r2(P.y1 - Y(b.margin))} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
          {b.name === "Flanker" ? (
            <T x={b.mid} y={Y(b.margin) + 17} anchor="middle" weight={600} fill={INK}>{b.name}</T>
          ) : b.name === "Crown jewel" ? (
            <T x={b.xa + 4} y={Y(b.margin) - 7} weight={600} fill={INK}>{b.name}</T>
          ) : (
            <T x={b.mid} y={Y(b.margin) - 7} anchor="middle" weight={600} fill={INK}>{b.name}</T>
          )}
        </g>
      ))}

      {/* entry buyers graduate upward to the crown jewel */}
      <path
        d={`M${arcFrom.x} ${arcFrom.y}C${arcFrom.x} ${P.y0 - 40} ${arcTo.x} ${P.y0 - 44} ${arcTo.x} ${arcTo.y}`}
        fill="none"
        stroke={SIGNAL}
        strokeWidth={LINE.bold}
        strokeLinecap="round"
      />
      <path d={head.down(arcTo.x, arcTo.y, 7)} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} strokeLinecap="round" strokeLinejoin="round" />
      <T x={r2((arcFrom.x + arcTo.x) / 2) + 14} y={P.y0 - 34} anchor="middle" weight={600} fill={SIGNAL}>Buyers graduate upward</T>

      {/* the discount rival meets the flanker */}
      <Arrow x1={482} y1={Y(2.6)} x2={flank.xb + 5} y2={Y(2.6)} color={COUNTER} w={LINE.bold} s={7} />
      <T x={484} y={Y(2.6) - 30} anchor="end" weight={600} fill={COUNTER}>Discount</T>
      <T x={484} y={Y(2.6) - 15} anchor="end" weight={600} fill={COUNTER}>rival</T>

      {/* axes */}
      <line x1={P.x0} y1={P.y1} x2={P.x1} y2={P.y1} stroke={INK} strokeWidth={1} />
      <line x1={P.x0} y1={P.y0} x2={P.x0} y2={P.y1} stroke={INK} strokeWidth={1} />
      {[0, 10, 20, 30, 40, 50].map((v) => (
        <T key={v} x={P.x0 - 6} y={Y(v) + 4} anchor="end">{`${v}%`}</T>
      ))}
      {[0, 25, 50, 75, 100].map((u) => (
        <g key={u}>
          <line x1={X(u)} y1={P.y1} x2={X(u)} y2={P.y1 + 4} stroke={INK} strokeWidth={LINE.hair} />
          <T x={X(u)} y={P.y1 + 17} anchor="middle">{`${u}%`}</T>
        </g>
      ))}
      <T x={r2((P.x0 + P.x1) / 2)} y={P.y1 + 37} anchor="middle" weight={600} fill={INK}>Share of unit volume</T>
      <YName x={13} y={r2((P.y0 + P.y1) / 2)}>Contribution margin</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Designing Review Solicitation and Incentive Strategies, on real data.
   Left: review intention (1 to 5) for an altruistic appeal alone and with a
   financial incentive, by whom the review is said to help. Wadi, Senecal,
   Fredette, & Legoux (2026), Study 2, Table 7: helping other customers 2.75
   then 4.32, helping the company 2.95 then 3.95.
   Right: field data from a North American online retailer, returning
   reviewers asked to help other shoppers, paid for any review versus paid
   only when the review is voted helpful. Wadi, Fredette, Senecal, & Legoux
   (2026), Table II: 74.3% then 62.2% wrote a review, 159.6 then 180.9
   characters per review.
   -------------------------------------------------------------------------- */

const INTENTION = [
  { name: "Help other customers", from: 2.75, to: 4.32, color: SIGNAL },
  { name: "Help the company", from: 2.95, to: 3.95, color: COUNTER },
];

const CONTINGENT = [
  { name: "Wrote a review", any: 74.3, helpful: 62.2, max: 100, fmt: (v: number) => `${Math.round(v)}%` },
  { name: "Characters per review", any: 159.6, helpful: 180.9, max: 200, fmt: (v: number) => `${Math.round(v)}` },
];

export function ReviewIncentives() {
  const L = { x0: 50, x1: 270, y0: 44, y1: 210 };
  const ly = (v: number) => r2(L.y1 - ((v - 1) / 4) * (L.y1 - L.y0));
  const xa = L.x0 + 34;
  const xb = L.x1 - 34;
  const R = { y0: 70, y1: 210 };
  const bw = 34;

  return (
    <Frame
      width={800}
      height={262}
      label="Two panels of real study data. Left, an online experiment: review intention on a 1 to 5 scale. With an altruistic appeal alone, asking customers to help other customers scores 2.75 and asking them to help the company scores 2.95. Adding a financial incentive raises help other customers to 4.32 but help the company only to 3.95. Right, field data from an online retailer for returning reviewers asked to help other customers: paying for any review, 74 percent wrote one, averaging 160 characters. Paying only for reviews voted helpful, 62 percent wrote one, averaging 181 characters."
    >
      {/* Left panel: altruistic appeal alone versus with cash */}
      <T x={L.x0 - 34} y={18} size={13} weight={600} fill={INK}>Online experiment</T>
      {[1, 2, 3, 4, 5].map((v) => (
        <g key={v}>
          <line x1={L.x0} y1={ly(v)} x2={L.x1} y2={ly(v)} stroke={v === 1 ? INK : RULE} strokeWidth={v === 1 ? 1 : LINE.hair} />
          <T x={L.x0 - 6} y={ly(v) + 4} anchor="end">{v}</T>
        </g>
      ))}
      <YName x={L.x0 - 36} y={r2((L.y0 + L.y1) / 2)}>Review intention</YName>
      <T x={xa} y={L.y1 + 18} anchor="middle" fill={INK}>Appeal only</T>
      <T x={xb} y={L.y1 + 18} anchor="middle" fill={INK}>Appeal plus cash</T>
      {INTENTION.map((s, i) => (
        <g key={s.name}>
          <line x1={xa} y1={ly(s.from)} x2={xb} y2={ly(s.to)} stroke={s.color} strokeWidth={LINE.bold} />
          <circle cx={xa} cy={ly(s.from)} r={4} fill={s.color} />
          <circle cx={xb} cy={ly(s.to)} r={4} fill={s.color} />
          <T x={xa - 8} y={ly(s.from) + (i === 0 ? 12 : -4)} anchor="end" fill={s.color}>{s.from.toFixed(2)}</T>
          <text x={xb + 8} y={ly(s.to) + (i === 0 ? -2 : 16)} fontFamily={BODY} fontSize={11.5} fill={s.color} style={NUM}>
            <tspan fontWeight={600}>{s.to.toFixed(2)}</tspan>
            <tspan dx={5}>{s.name}</tspan>
          </text>
        </g>
      ))}

      <line x1={436} y1={8} x2={436} y2={252} stroke={RULE2} strokeWidth={1} />

      {/* Right panel: paid for any review versus only for helpful reviews */}
      <T x={466} y={18} size={13} weight={600} fill={INK}>Retailer field data, returning reviewers</T>
      <T x={466} y={36}>Cash paid for any review, or only for reviews voted helpful</T>
      {CONTINGENT.map((c, i) => {
        const x0 = 486 + i * 160;
        const hy = (v: number) => r2(R.y1 - (v / c.max) * (R.y1 - R.y0));
        const pair = [
          { key: "Any review", v: c.any, fill: PAPER3, stroke: INK, text: INK },
          { key: "Helpful only", v: c.helpful, fill: COUNTER_SOFT, stroke: COUNTER, text: COUNTER },
        ];
        return (
          <g key={c.name}>
            <T x={x0 + bw + 6} y={R.y0 - 10} anchor="middle" weight={600} fill={INK}>{c.name}</T>
            {pair.map((p, j) => {
              const bx = x0 + j * (bw + 12);
              return (
                <g key={p.key}>
                  <rect x={bx} y={hy(p.v)} width={bw} height={r2(R.y1 - hy(p.v))} fill={p.fill} stroke={p.stroke} strokeWidth={1} />
                  <T x={bx + bw / 2} y={hy(p.v) - 6} anchor="middle" weight={600} fill={p.text}>{c.fmt(p.v)}</T>
                  <T x={bx + bw / 2} y={R.y1 + 18} anchor="middle" fill={p.text}>{p.key === "Any review" ? "Any" : "Helpful"}</T>
                </g>
              );
            })}
            <line x1={x0 - 8} y1={R.y1} x2={x0 + 2 * bw + 20} y2={R.y1} stroke={INK} strokeWidth={1} />
          </g>
        );
      })}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Brand Pull in Delegation Prompts Versus Brand-Blind Agent Screening: the
   buyer's prompt decides the branch. A brand-anchored prompt locks the agent
   onto the named brand and a rival's discount is never considered. An open
   category prompt sends the agent screening every brand on specs, price and
   verified reviews down to a shortlist.
   -------------------------------------------------------------------------- */

function Prompt({ x, y, w, children }: { x: number; y: number; w: number; children: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={34} rx={6} fill={PAPER} stroke={INK} strokeWidth={1} />
      <text x={x + 12} y={y + 21} fontFamily={BODY} fontSize={12} fill={INK} fontStyle="italic" style={NUM}>
        {children}
      </text>
    </g>
  );
}

export function DelegationTree() {
  const person = { x: 34, y: 160 };
  const topY = 74;
  const botY = 236;
  const agentX = 420;

  /* open screening: brands surviving each gate, as (column, row) cells in a 2 x 4 grid */
  const cols = [494, 584, 674, 756];
  const survive = [8, 5, 3, 2];
  const gates = ["Specs", "Price", "Verified reviews"];
  const cell = (c: number, k: number) => ({ x: cols[c] + (k % 2) * 32 - 16, y: botY - 48 + Math.floor(k / 2) * 28 });

  return (
    <Frame
      width={800}
      height={334}
      label="A two-branch decision tree for agent-mediated purchasing. A buyer writes a delegation prompt to an AI agent. On the upper branch the prompt names the brand: buy Sony WH-1000XM5 headphones. The agent goes straight to the Sony headphones, and a rival's pair at 10 percent off is not considered. On the lower branch the prompt is open: noise-cancelling headphones under $300. The agent screens eight brands, cutting them to five on specs, three on price and two on verified reviews, which form the shortlist."
    >
      <Person cx={person.x} cy={person.y} />
      <path d={`M${person.x + 24} ${person.y - 4}C110 ${person.y - 4} 90 ${topY} 122 ${topY}`} fill="none" stroke={INK} strokeWidth={1} />
      <path d={`M${person.x + 24} ${person.y + 4}C110 ${person.y + 4} 90 ${botY} 122 ${botY}`} fill="none" stroke={INK} strokeWidth={1} />

      {/* Upper branch: brand-anchored prompt */}
      <T x={122} y={topY - 30} weight={600} fill={INK}>Brand-anchored prompt</T>
      <Prompt x={122} y={topY - 17} w={262}>&ldquo;Buy Sony WH-1000XM5 headphones&rdquo;</Prompt>
      <Arrow x1={386} y1={topY} x2={394} y2={topY} />
      <Agent cx={agentX} cy={topY + 2} />
      <Arrow x1={446} y1={topY} x2={500} y2={topY} color={SIGNAL} w={LINE.bold} s={7} />
      <rect x={506} y={topY - 30} width={96} height={60} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
      <Phones cx={554} cy={topY - 10} s={1.2} color={SIGNAL} />
      <T x={554} y={topY + 21} anchor="middle" weight={600} fill={SIGNAL}>Sony</T>
      <rect x={656} y={topY - 30} width={96} height={60} fill={PAPER} stroke={COUNTER} strokeWidth={1} strokeDasharray="3 3" />
      <Phones cx={704} cy={topY - 10} s={1.2} color={COUNTER} />
      <T x={704} y={topY + 21} anchor="middle" weight={600} fill={COUNTER}>10% off</T>
      <T x={704} y={topY + 48} anchor="middle" fill={COUNTER}>Never considered</T>

      <line x1={122} y1={150} x2={790} y2={150} stroke={RULE} strokeWidth={1} />

      {/* Lower branch: open category prompt */}
      <T x={122} y={botY - 30} weight={600} fill={INK}>Open category prompt</T>
      <Prompt x={122} y={botY - 17} w={262}>&ldquo;Noise-cancelling headphones under $300&rdquo;</Prompt>
      <Arrow x1={386} y1={botY} x2={394} y2={botY} />
      <Agent cx={agentX} cy={botY + 2} />
      <Arrow x1={446} y1={botY} x2={464} y2={botY} color={SIGNAL} w={LINE.bold} s={7} />
      {cols.map((_, c) => (
        <g key={c}>
          {Array.from({ length: survive[c] }, (_, k) => {
            const p = cell(c, k);
            const last = c === cols.length - 1;
            return <Phones key={k} cx={p.x} cy={p.y} s={0.9} color={last ? SIGNAL : INK} fill={last ? SIGNAL_SOFT : PAPER} />;
          })}
        </g>
      ))}
      {gates.map((g, i) => {
        const gx = r2((cols[i] + cols[i + 1]) / 2);
        return (
          <g key={g}>
            <line x1={gx} y1={botY - 62} x2={gx} y2={botY + 62} stroke={INK3} strokeWidth={1} />
            <T x={gx} y={botY + 80} anchor="middle" fill={INK}>{g}</T>
          </g>
        );
      })}
      <T x={cols[3]} y={botY - 70} anchor="middle" weight={600} fill={SIGNAL}>Shortlist</T>
    </Frame>
  );
}
