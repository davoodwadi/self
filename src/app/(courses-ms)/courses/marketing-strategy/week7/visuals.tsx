"use client";

import React, { useState } from "react";
import {
  BODY,
  COUNTER,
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
  Segmented,
  Slider,
  r2,
} from "../_visuals/kit";
import { Agent } from "../_visuals/objects";

const ink = { stroke: INK, strokeWidth: LINE.outline, strokeLinejoin: "round" as const };
const NUM = { fontVariantNumeric: "lining-nums tabular-nums" } as const;

function T({
  x,
  y,
  children,
  anchor = "start",
  size = 12,
  weight = 400,
  fill = INK3,
  strike = false,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  weight?: number;
  fill?: string;
  strike?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={BODY}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      style={NUM}
      textDecoration={strike ? "line-through" : undefined}
    >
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

const usd = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(Math.round(v)).toLocaleString("en-US")}`;
const cents = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}`;

/* --------------------------------------------------------------------------
   Why Cost-Plus and Blind Competitor-Matching Fail: one product, three
   prices. The unit cost floor, the rival's price and the customer's value
   ceiling are the same for all three. Cost-plus and rival-matching leave
   most of the value with the buyer, value-based pricing sits just under it.
   -------------------------------------------------------------------------- */

const PA = { top: 34, base: 262, max: 130, x0: 178, x1: 784 };
const pay = (v: number) => r2(PA.base - (v / PA.max) * (PA.base - PA.top));

export function PricingApproaches() {
  const COST = 40;
  const RIVAL = 70;
  const VALUE = 120;
  const cols = [
    { name: "Cost-plus", rule: "Cost plus 30% markup", price: 52, x: 280 },
    { name: "Rival-matching", rule: "Copies the rival's price", price: 70, x: 480 },
    { name: "Value-based", rule: "Just below customer value", price: 105, x: 680 },
  ];
  const w = 104;
  const lines = [
    { v: VALUE, label: "Customer value", color: INK, dash: "5 4" },
    { v: RIVAL, label: "Rival price", color: COUNTER, dash: "2 3" },
    { v: COST, label: "Unit cost", color: INK, dash: undefined },
  ];

  return (
    <Frame
      width={800}
      height={318}
      label="One product priced three ways against the same unit cost of $40, a rival price of $70 and a customer value of $120. Cost-plus prices at $52, keeping a $12 margin and leaving $68 of value with the buyer. Rival-matching prices at $70, keeping $30 and leaving $50. Value-based pricing sets $105, keeping a $65 margin and leaving the buyer $15 as a reason to switch."
    >
      {lines.map((l) => (
        <g key={l.label}>
          <line x1={PA.x0 - 8} x2={PA.x1} y1={pay(l.v)} y2={pay(l.v)} stroke={l.color} strokeWidth={LINE.outline} strokeDasharray={l.dash} />
          <T x={PA.x0 - 16} y={pay(l.v) - 2} anchor="end" weight={600} fill={l.color}>{l.label}</T>
          <T x={PA.x0 - 16} y={pay(l.v) + 13} anchor="end" fill={INK3}>{usd(l.v)}</T>
        </g>
      ))}
      <line x1={PA.x0 - 8} x2={PA.x1} y1={PA.base} y2={PA.base} stroke={INK} strokeWidth={LINE.outline} />

      {cols.map((c) => {
        const left = c.x - w / 2;
        const gap = VALUE - c.price;
        return (
          <g key={c.name}>
            {/* Value the buyer keeps, above the price */}
            <rect x={left} y={pay(VALUE)} width={w} height={r2(pay(c.price) - pay(VALUE))} fill={PAPER} stroke={INK3} strokeWidth={LINE.hair} strokeDasharray="3 3" />
            {gap > 30 ? (
              <>
                <T x={c.x} y={r2((pay(VALUE) + pay(c.price)) / 2 - 2)} anchor="middle" fill={INK}>Value left</T>
                <T x={c.x} y={r2((pay(VALUE) + pay(c.price)) / 2 + 13)} anchor="middle" fill={INK}>with buyer {usd(gap)}</T>
              </>
            ) : (
              <T x={c.x} y={r2((pay(VALUE) + pay(c.price)) / 2 + 4)} anchor="middle" fill={INK}>Buyer keeps {usd(gap)}</T>
            )}
            {/* Unit cost and the margin above it */}
            <rect x={left} y={pay(COST)} width={w} height={r2(PA.base - pay(COST))} fill={PAPER3} {...ink} />
            <rect x={left} y={pay(c.price)} width={w} height={r2(pay(COST) - pay(c.price))} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
            <line x1={left - 6} x2={left + w + 6} y1={pay(c.price)} y2={pay(c.price)} stroke={SIGNAL} strokeWidth={LINE.bold} />
            {c.price - COST >= 20 ? (
              <T x={c.x} y={r2((pay(c.price) + pay(COST)) / 2 + 4)} anchor="middle" weight={600} fill={SIGNAL}>Margin {usd(c.price - COST)}</T>
            ) : (
              <T x={left + w + 10} y={r2((pay(c.price) + pay(COST)) / 2 + 4)} weight={600} fill={SIGNAL}>Margin {usd(c.price - COST)}</T>
            )}
            <T x={c.x} y={PA.base + 22} anchor="middle" weight={600} fill={INK} size={13}>{c.name}</T>
            <T x={c.x} y={PA.base + 38} anchor="middle">{`Price ${usd(c.price)}`}</T>
            <T x={c.x} y={PA.base + 53} anchor="middle">{c.rule}</T>
          </g>
        );
      })}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Calculating Economic Value to the Customer: a commercial dishwasher sold
   against the next-best rival model. Savings stack on top of the reference
   value, switching costs come off, and the firm's price splits the net
   differentiation value between its premium and the buyer's inducement.
   -------------------------------------------------------------------------- */

const EV = { top: 40, base: 270, max: 16000 };
const evy = (v: number) => r2(EV.base - (v / EV.max) * (EV.base - EV.top));

export function EvcWaterfall() {
  const REF = 10000;
  const LABOR = 4000;
  const ENERGY = 3000;
  const SWITCH = 1500;
  const EVC = REF + LABOR + ENERGY - SWITCH;
  const PRICE = 13000;
  const w = 74;
  const xs = [118, 236, 354, 472, 590, 712];
  const bw = (i: number) => (i === 4 ? 104 : i === 5 ? 92 : w);
  const bar = (i: number, from: number, to: number, fill: string, stroke = INK, dash?: string) => (
    <rect x={xs[i] - bw(i) / 2} y={evy(Math.max(from, to))} width={bw(i)} height={r2(Math.abs(evy(from) - evy(to)))} fill={fill} stroke={stroke} strokeWidth={LINE.outline} strokeDasharray={dash} strokeLinejoin="round" />
  );
  const link = (i: number, v: number) => (
    <line x1={xs[i] + bw(i) / 2} x2={xs[i + 1] - bw(i + 1) / 2} y1={evy(v)} y2={evy(v)} stroke={INK3} strokeWidth={LINE.hair} strokeDasharray="2 2" />
  );
  const names: [string, string][] = [
    ["Rival model", "Reference value"],
    ["Labor", "savings"],
    ["Energy", "savings"],
    ["Training and", "switching"],
    ["Total EVC", ""],
    [`Price ${usd(PRICE)}`, "and inducement"],
  ];

  return (
    <Frame
      width={800}
      height={322}
      label="Economic value to the customer for a commercial dishwasher. The rival model's price of $10,000 is the reference value. Labor savings add $4,000 and energy savings add $3,000. Training and switching costs subtract $1,500. Total EVC is $15,500, of which $5,500 is net differentiation value. A price of $13,000 gives the firm a $3,000 premium over the reference and leaves the buyer $2,500 as an inducement to switch."
    >
      {[0, 5000, 10000, 15000].map((v) => (
        <g key={v}>
          <line x1={64} x2={770} y1={evy(v)} y2={evy(v)} stroke={v === 0 ? INK : RULE} strokeWidth={v === 0 ? LINE.outline : LINE.hair} />
          <T x={56} y={evy(v) + 4} anchor="end">{usd(v)}</T>
        </g>
      ))}

      {/* 1 Reference value */}
      {bar(0, 0, REF, PAPER3)}
      <T x={xs[0]} y={evy(REF) - 8} anchor="middle" weight={600} fill={INK}>{usd(REF)}</T>
      {link(0, REF)}
      {/* 2 and 3 Positive differentiation */}
      {bar(1, REF, REF + LABOR, SIGNAL_SOFT, SIGNAL)}
      <T x={xs[1]} y={evy(REF + LABOR) - 8} anchor="middle" weight={600} fill={SIGNAL}>+{usd(LABOR)}</T>
      {link(1, REF + LABOR)}
      {bar(2, REF + LABOR, REF + LABOR + ENERGY, SIGNAL_SOFT, SIGNAL)}
      <T x={xs[2]} y={evy(REF + LABOR + ENERGY) - 8} anchor="middle" weight={600} fill={SIGNAL}>+{usd(ENERGY)}</T>
      {link(2, REF + LABOR + ENERGY)}
      {/* 4 Negative differentiation */}
      {bar(3, REF + LABOR + ENERGY, EVC, PAPER)}
      <T x={xs[3]} y={evy(EVC) + 17} anchor="middle" weight={600} fill={INK}>−{usd(SWITCH)}</T>
      {link(3, EVC)}
      {/* 5 Total EVC */}
      {bar(4, 0, REF, PAPER3)}
      {bar(4, REF, EVC, SIGNAL_SOFT, SIGNAL)}
      <T x={xs[4]} y={evy(EVC) - 8} anchor="middle" weight={600} fill={INK}>{usd(EVC)}</T>
      <T x={xs[4]} y={r2((evy(REF) + evy(EVC)) / 2 - 3)} anchor="middle" fill={SIGNAL} weight={600}>Net</T>
      <T x={xs[4]} y={r2((evy(REF) + evy(EVC)) / 2 + 11)} anchor="middle" fill={SIGNAL} weight={600}>differentiation</T>
      <T x={xs[4]} y={r2((evy(REF) + evy(EVC)) / 2 + 25)} anchor="middle" fill={SIGNAL}>{usd(EVC - REF)}</T>
      {link(4, EVC)}
      {/* 6 Price splits the net differentiation value */}
      {bar(5, 0, REF, PAPER3)}
      {bar(5, REF, PRICE, SIGNAL, SIGNAL)}
      {bar(5, PRICE, EVC, PAPER, INK3, "3 3")}
      <T x={xs[5]} y={r2((evy(REF) + evy(PRICE)) / 2 - 2)} anchor="middle" weight={600} fill={PAPER}>Premium</T>
      <T x={xs[5]} y={r2((evy(REF) + evy(PRICE)) / 2 + 12)} anchor="middle" fill={PAPER}>{usd(PRICE - REF)}</T>
      <T x={xs[5]} y={r2((evy(PRICE) + evy(EVC)) / 2 - 1)} anchor="middle" weight={600} fill={INK}>Inducement</T>
      <T x={xs[5]} y={r2((evy(PRICE) + evy(EVC)) / 2 + 13)} anchor="middle" fill={INK}>{usd(EVC - PRICE)}</T>
      <T x={xs[5]} y={r2(evy(REF) + 30)} anchor="middle" fill={INK}>Reference</T>
      <T x={xs[5]} y={r2(evy(REF) + 45)} anchor="middle" fill={INK}>{usd(REF)}</T>

      {names.map(([a, b], i) => (
        <g key={i}>
          <T x={xs[i]} y={EV.base + 20} anchor="middle" weight={600} fill={INK}>{a}</T>
          {b ? <T x={xs[i]} y={EV.base + 35} anchor="middle" weight={600} fill={INK}>{b}</T> : null}
        </g>
      ))}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Price Fences, Versioning, and Two-Part Tariffs: the same linear demand
   curve (price 100 minus quantity, unit cost $20) served by one price and by
   three fenced tiers. One price at $60 earns $1.6M in contribution, and tiers at
   $80, $60 and $40 earn $2.4M and also reach budget buyers.
   -------------------------------------------------------------------------- */

function DemandPanel({ ox, title, tiers, total, pricedOut }: { ox: number; title: string; tiers: { q0: number; q1: number; p: number; name?: string }[]; total: string; pricedOut?: boolean }) {
  const top = 46;
  const base = 262;
  const w = 300;
  const px = (q: number) => r2(ox + (q / 100) * w);
  const py = (p: number) => r2(base - (p / 100) * (base - top));
  const COST = 20;
  return (
    <g>
      <T x={ox + w / 2} y={22} anchor="middle" weight={600} fill={INK} size={13}>{title}</T>
      {[20, 40, 60, 80].map((p) => (
        <g key={p}>
          <line x1={ox} x2={ox + w} y1={py(p)} y2={py(p)} stroke={RULE} strokeWidth={LINE.hair} />
          <T x={ox - 7} y={py(p) + 4} anchor="end">{`$${p}`}</T>
        </g>
      ))}
      {[20, 40, 60, 80].map((q) => (
        <T key={q} x={px(q)} y={base + 17} anchor="middle">{q}</T>
      ))}
      {tiers.map((t, i) => (
        <g key={i}>
          <rect x={px(t.q0)} y={py(t.p)} width={r2(px(t.q1) - px(t.q0))} height={r2(py(COST) - py(t.p))} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
          {t.name ? (
            <>
              <T x={r2((px(t.q0) + px(t.q1)) / 2)} y={py(t.p) + 17} anchor="middle" weight={600} fill={SIGNAL}>{t.name}</T>
              <T x={r2((px(t.q0) + px(t.q1)) / 2)} y={py(t.p) + 31} anchor="middle" fill={INK}>{`$${t.p}`}</T>
            </>
          ) : (
            <T x={r2((px(t.q0) + px(t.q1)) / 2)} y={py(t.p) + 17} anchor="middle" fill={INK}>{`$${t.p}`}</T>
          )}
        </g>
      ))}
      {pricedOut ? (
        <>
          <T x={px(42)} y={py(33)} fill={INK}>Budget</T>
          <T x={px(42)} y={py(33) + 14} fill={INK}>priced out</T>
        </>
      ) : null}
      <line x1={ox} x2={ox + w} y1={py(COST)} y2={py(COST)} stroke={INK} strokeWidth={LINE.outline} strokeDasharray="5 4" />
      <T x={ox + w} y={py(COST) - 5} anchor="end" fill={INK}>Unit cost</T>
      <line x1={px(0)} y1={py(100)} x2={px(100)} y2={py(0)} stroke={INK} strokeWidth={LINE.bold} />
      <T x={px(14)} y={py(95)} fill={INK} weight={600}>Demand</T>
      <line x1={ox} x2={ox} y1={top - 6} y2={base} stroke={INK} strokeWidth={LINE.outline} />
      <line x1={ox} x2={ox + w} y1={base} y2={base} stroke={INK} strokeWidth={LINE.outline} />
      <T x={ox + w / 2} y={base + 36} anchor="middle" fill={INK}>Units sold (thousands)</T>
      <T x={ox + w / 2} y={base + 58} anchor="middle" weight={600} fill={SIGNAL} size={13}>{`Contribution ${total}`}</T>
    </g>
  );
}

export function FencedDemand() {
  return (
    <Frame
      width={800}
      height={330}
      label="Two copies of the same demand curve with a unit cost of $20. With one price of $60, the firm sells 40 thousand units and earns $1.6M in contribution, while budget buyers willing to pay between $20 and $60 are priced out. With three fenced tiers, Best at $80, Better at $60 and Good at $40, each selling 20 thousand units, the firm earns $2.4M."
    >
      <YName x={22} y={154}>Price</YName>
      <DemandPanel ox={78} title="One price" tiers={[{ q0: 0, q1: 40, p: 60 }]} total="$1.6M" pricedOut />
      <DemandPanel
        ox={474}
        title="Three fenced tiers"
        tiers={[
          { q0: 0, q1: 20, p: 80, name: "Best" },
          { q0: 20, q1: 40, p: 60, name: "Better" },
          { q0: 40, q1: 60, p: 40, name: "Good" },
        ]}
        total="$2.4M"
      />
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Mixed Bundling and Price Waterfall Leakage: a $100 list price falls to an
   $80 pocket price. Two discounts come off the invoice, three more leak out
   after it.
   -------------------------------------------------------------------------- */

const PW = { top: 52, base: 262, max: 100 };
const pwy = (v: number) => r2(PW.base - (v / PW.max) * (PW.base - PW.top));

export function PriceWaterfall() {
  const steps: { a: string; b: string; d: number; kind: "total" | "leak" }[] = [
    { a: "List", b: "price", d: 100, kind: "total" },
    { a: "Order-size", b: "discount", d: -6, kind: "leak" },
    { a: "Promotional", b: "allowance", d: -5, kind: "leak" },
    { a: "Invoice", b: "price", d: 0, kind: "total" },
    { a: "Co-op", b: "rebate", d: -4, kind: "leak" },
    { a: "Free", b: "freight", d: -3, kind: "leak" },
    { a: "Payment", b: "terms", d: -2, kind: "leak" },
    { a: "Pocket", b: "price", d: 0, kind: "total" },
  ];
  const w = 58;
  const gap = 91;
  const x0 = 104;
  let level = 0;
  const bars = steps.map((s, i) => {
    const x = x0 + i * gap;
    if (s.kind === "total") {
      if (s.d) level = s.d;
      return { ...s, x, from: 0, to: level };
    }
    const from = level;
    level += s.d;
    return { ...s, x, from, to: level };
  });
  const last = bars.length - 1;

  return (
    <Frame
      width={800}
      height={318}
      label="A price waterfall. The list price is $100. An order-size discount of $6 and a promotional allowance of $5 bring the invoice price to $89. Off the invoice, a co-op rebate of $4, free freight worth $3 and extended payment terms worth $2 bring the pocket price the firm actually keeps to $80."
    >
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1={60} x2={780} y1={pwy(v)} y2={pwy(v)} stroke={v === 0 ? INK : RULE} strokeWidth={v === 0 ? LINE.outline : LINE.hair} />
          <T x={52} y={pwy(v) + 4} anchor="end">{`$${v}`}</T>
        </g>
      ))}

      {/* On-invoice and off-invoice brackets */}
      {[
        { a: bars[1].x - w / 2, b: bars[2].x + w / 2, label: "On the invoice" },
        { a: bars[4].x - w / 2, b: bars[6].x + w / 2, label: "Off the invoice" },
      ].map((g) => (
        <g key={g.label}>
          <path d={`M${g.a} 36V30H${g.b}V36`} fill="none" stroke={INK3} strokeWidth={LINE.hair} />
          <T x={r2((g.a + g.b) / 2)} y={22} anchor="middle" fill={INK}>{g.label}</T>
        </g>
      ))}

      {bars.map((b, i) => {
        const fill = b.kind === "leak" ? PAPER : i === last ? SIGNAL : PAPER3;
        const stroke = i === last ? SIGNAL : INK;
        return (
          <g key={i}>
            <rect x={b.x - w / 2} y={pwy(Math.max(b.from, b.to))} width={w} height={r2(Math.abs(pwy(b.from) - pwy(b.to)))} fill={fill} stroke={stroke} strokeWidth={LINE.outline} strokeLinejoin="round" />
            {i < last ? (
              <line x1={b.x + w / 2} x2={bars[i + 1].x - w / 2} y1={pwy(b.to)} y2={pwy(b.to)} stroke={INK3} strokeWidth={LINE.hair} strokeDasharray="2 2" />
            ) : null}
            {b.kind === "leak" ? (
              <T x={b.x} y={pwy(b.to) + 16} anchor="middle" weight={600} fill={INK}>{`−$${-b.d}`}</T>
            ) : (
              <T x={b.x} y={pwy(b.to) - 8} anchor="middle" weight={600} fill={i === last ? SIGNAL : INK}>{`$${b.to}`}</T>
            )}
            <T x={b.x} y={PW.base + 20} anchor="middle" weight={600} fill={i === last ? SIGNAL : INK}>{b.a}</T>
            <T x={b.x} y={PW.base + 35} anchor="middle" weight={600} fill={i === last ? SIGNAL : INK}>{b.b}</T>
          </g>
        );
      })}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   How AI Shopping Agents Respond to Price Anchors and Promotional Cues.
   Real data: Wadi & Ma (2026), "The Bounded Algorithmic Rationality of Large
   Language Models as Surrogate Consumers" (JAMS working paper). Study 3.1,
   equivalent price reduction of a discount label at an identical net price:
   Gemini 3.1 Pro $0.18, $0.37, $0.55, $0.74 and Gemini 3.1 Flash Lite $1.09,
   $2.18, $3.26, $4.35 at 10, 20, 30, 40%. Study 2.1, equivalent price
   reduction of a .99 ending: Pro $0.22, Gemini 3 Flash $0.14, Flash Lite
   −$0.01. Coffee choice sets of four brands, 901 and 913 sets per model.
   -------------------------------------------------------------------------- */

type Cue = "strike" | "nine";

const DEAL = { pro: 0.74 / 40, lite: 4.35 / 40 };
const NINE = [
  { name: "Gemini 3.1 Pro", v: 0.22 },
  { name: "Gemini 3 Flash", v: 0.14 },
  { name: "Gemini 3.1 Flash Lite", v: -0.01 },
];

function Card({ x, y, deal, cue, depth }: { x: number; y: number; deal: boolean; cue: Cue; depth: number }) {
  const w = 150;
  const h = 128;
  const list = 12 / (1 - depth / 100);
  const price = cue === "nine" && deal ? "$11.99" : "$12.00";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={PAPER} stroke={deal ? SIGNAL : INK} strokeWidth={deal ? LINE.bold : LINE.outline} />
      <T x={x + 14} y={y + 24} weight={600} fill={INK} size={13}>Folgers</T>
      <T x={x + 14} y={y + 42}>20.5 oz</T>
      {cue === "strike" && deal ? (
        <>
          <rect x={x + 14} y={y + 54} width={52} height={20} rx={2} fill={INK} />
          <T x={x + 40} y={y + 68} anchor="middle" weight={600} fill={PAPER}>{`−${depth}%`}</T>
          <T x={x + 76} y={y + 70} weight={600} fill={INK} size={17}>{price}</T>
          <T x={x + 14} y={y + 100} fill={INK3}>List price</T>
          <T x={x + 76} y={y + 100} fill={INK3} strike>{cents(list)}</T>
        </>
      ) : (
        <T x={x + 14} y={y + 72} weight={600} fill={INK} size={17}>{price}</T>
      )}
    </g>
  );
}

export function AgentDealLab() {
  const [cue, setCue] = useState<Cue>("strike");
  const [depth, setDepth] = useState(25);
  const rows =
    cue === "strike"
      ? [
          { name: "Gemini 3.1 Pro", v: DEAL.pro * depth },
          { name: "Gemini 3.1 Flash Lite", v: DEAL.lite * depth },
        ]
      : NINE;
  const max = cue === "strike" ? 5 : 0.25;
  const ticks = cue === "strike" ? [0, 1, 2, 3, 4, 5] : [0, 0.1, 0.2];
  const actual = cue === "strike" ? 0 : 0.01;
  const bx0 = 590;
  const bx1 = 762;
  const bx = (v: number) => r2(bx0 + (v / max) * (bx1 - bx0));
  const rowY = (i: number) => 112 + i * (cue === "strike" ? 56 : 40);
  const plotTop = 84;
  const plotBot = 222;
  const label =
    cue === "strike"
      ? `An AI shopping agent compares two identical packs of Folgers coffee, 20.5 oz at $12.00. One also shows a ${depth}% discount badge and a struck list price of ${cents(12 / (1 - depth / 100))}. The agent acts as if the badged pack were cheaper by ${cents(DEAL.pro * depth)} for Gemini 3.1 Pro and ${cents(DEAL.lite * depth)} for Gemini 3.1 Flash Lite, although the actual saving is $0.00.`
      : "An AI shopping agent compares two packs of Folgers coffee, 20.5 oz, one at $12.00 and one at $11.99. The actual saving is one cent. Gemini 3.1 Pro acts as if the price fell by $0.22, Gemini 3 Flash by $0.14, and Gemini 3.1 Flash Lite by about nothing.";

  return (
    <div>
      <Frame width={800} height={248} label={label}>
        <Agent cx={185} cy={36} s={0.95} />
        <path d="M150 64L112 84M220 64L258 84" fill="none" stroke={SIGNAL} strokeWidth={LINE.hair} strokeDasharray="3 3" />
        <Card x={30} y={94} deal={false} cue={cue} depth={depth} />
        <Card x={200} y={94} deal cue={cue} depth={depth} />

        <line x1={384} x2={384} y1={20} y2={232} stroke={RULE2} strokeWidth={LINE.hair} />

        <T x={420} y={36} weight={600} fill={INK} size={13}>The agent acts as if the price fell by</T>
        <T x={bx(actual)} y={plotTop - 14} anchor="middle" fill={INK}>Actual saving {cents(actual)}</T>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={bx(t)} x2={bx(t)} y1={plotTop} y2={plotBot} stroke={RULE} strokeWidth={LINE.hair} />
            <T x={bx(t)} y={plotBot + 16} anchor="middle" size={11.5}>{cue === "strike" ? `$${t}` : cents(t)}</T>
          </g>
        ))}
        <line x1={bx(actual)} x2={bx(actual)} y1={plotTop - 6} y2={plotBot} stroke={INK} strokeWidth={LINE.bold} />
        {rows.map((r, i) => {
          const y = rowY(i);
          const v = Math.max(r.v, 0);
          return (
            <g key={r.name}>
              <T x={bx0 - 12} y={y + 5} anchor="end" fill={INK} weight={600}>{r.name}</T>
              <rect x={bx0} y={y - 11} width={r2(Math.max(bx(v) - bx0, 0))} height={22} fill={SIGNAL} />
              <T x={r2(Math.max(bx(v), bx(actual)) + 6)} y={y + 5} fill={INK} weight={600}>{cents(r.v)}</T>
            </g>
          );
        })}
      </Frame>
      <Segmented<Cue>
        label="Price cue"
        value={cue}
        onChange={setCue}
        options={[
          { id: "strike", label: "Strike-through list price" },
          { id: "nine", label: "$11.99 instead of $12.00" },
        ]}
      />
      <div className={cue === "strike" ? "" : "invisible"} aria-hidden={cue !== "strike"}>
        <Slider label="Discount shown" value={depth} min={10} max={40} step={5} onChange={setDepth} formatValue={(v) => `${v}%`} />
      </div>
    </div>
  );
}
