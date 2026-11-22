"use client";

import React, { useState } from "react";
import { Arrow, BODY, Frame, INK, INK3, Key, LINE, PAPER, PAPER3, RULE2, SIGNAL, SIGNAL_SOFT, Slider, headAlong, r2, seeded } from "../_visuals/kit";
import { Agent, Person } from "../_visuals/objects";

const ink = { stroke: INK, strokeWidth: LINE.outline, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const NUM = { fontVariantNumeric: "lining-nums tabular-nums" } as const;

/* --------------------------------------------------------------------------
   Value Creation and Value Capture: the value bar. The price slider moves the
   line between what the firm keeps and what the customer keeps.
   -------------------------------------------------------------------------- */

const WTP = 120;
const COST = 45;
const OPP = 20;

export function ValueStick() {
  const [price, setPrice] = useState(80);
  const y = (v: number) => r2(340 - (v - OPP) * 2.9);
  const x0 = 190;
  const w = 60;

  const level = (v: number, name: string, accent = false) => (
    <g>
      <line x1={x0 - 7} y1={y(v)} x2={x0} y2={y(v)} stroke={accent ? SIGNAL : INK} strokeWidth={LINE.outline} />
      <text x={x0 - 12} y={y(v) + 4} textAnchor="end" fontFamily={BODY} fontSize={11.5} fill={accent ? SIGNAL : INK3} fontWeight={accent ? 600 : 400} style={NUM}>
        {name}{" "}
        <tspan fontWeight={600} fill={accent ? SIGNAL : INK}>{`$${v}`}</tspan>
      </text>
    </g>
  );

  const share = (from: number, to: number, name: string, fill: string, accent = false) => (
    <g>
      <rect x={x0} y={y(to)} width={w} height={r2(y(from) - y(to))} fill={fill} stroke={INK} strokeWidth={LINE.outline} />
      <text x={x0 + w + 12} y={r2((y(from) + y(to)) / 2 + 4)} fontFamily={BODY} fontSize={11.5} fill={accent ? SIGNAL : INK3} fontWeight={accent ? 600 : 400} style={NUM}>
        {name}{" "}
        <tspan fontWeight={600} fill={accent ? SIGNAL : INK}>{`$${to - from}`}</tspan>
      </text>
    </g>
  );

  return (
    <div>
      <Frame
        width={440}
        height={362}
        label={`Value bar from the supplier's opportunity cost of $${OPP} to the buyer's willingness to pay of $${WTP}. At a price of $${price}, the supplier keeps $${COST - OPP}, the firm keeps $${price - COST} and the customer keeps $${WTP - price}.`}
      >
        {share(OPP, COST, "Supplier surplus", PAPER3)}
        {share(COST, price, "Firm margin", SIGNAL, true)}
        {share(price, WTP, "Customer surplus", PAPER)}

        {level(WTP, "Willingness to pay")}
        {level(price, "Price", true)}
        {level(COST, "Unit cost")}
        {level(OPP, "Supplier opportunity cost")}

        <path d={`M396 ${y(WTP)}H403V${y(OPP)}H396`} fill="none" {...ink} />
        <text transform={`translate(421 ${r2((y(WTP) + y(OPP)) / 2)}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={11.5} fill={INK3} style={NUM}>
          Total value created{" "}
          <tspan fontWeight={600} fill={INK}>{`$${WTP - OPP}`}</tspan>
        </text>
      </Frame>
      <Slider label="Price" value={price} min={55} max={110} step={5} onChange={setPrice} formatValue={(v) => `$${v}`} />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Corporate, Business-Unit, and Marketing Strategy: one firm, three levels.
   -------------------------------------------------------------------------- */

export function StrategyLevels() {
  const rnd = seeded(11);
  const units = [178, 238, 298];
  const dots = Array.from({ length: 26 }, () => ({ x: r2(166 + rnd() * 144), y: r2(232 + rnd() * 62) }));
  const target = { cx: 272, cy: 262, r: 27 };
  const inTarget = (d: { x: number; y: number }) => Math.hypot(d.x - target.cx, d.y - target.cy) < target.r - 5;

  const tier = (yy: number, name: string, scope: string) => (
    <g>
      <text x={8} y={yy} fontFamily={BODY} fontSize={12.5} fontWeight={600} fill={INK}>{name}</text>
      <text x={8} y={yy + 16} fontFamily={BODY} fontSize={11.5} fill={INK3}>{scope}</text>
    </g>
  );

  return (
    <Frame width={400} height={320} label="A three-level hierarchy. Corporate strategy sets the portfolio of business units, one business unit seeks competitive advantage, and marketing chooses a target group among its customers. Capital and direction flow down and customer insight flows up.">
      {/* Corporate: the head office above its portfolio of business units. */}
      <rect x={208} y={26} width={60} height={32} fill={PAPER3} {...ink} />
      <path d={`M238 58V92M${units[0]} 92H${units[2]}M${units[0]} 92V120M238 92V120M${units[2]} 92V120`} fill="none" {...ink} />
      {units.map((cx, i) => (
        <rect key={cx} x={cx - 22} y={120} width={44} height={28} fill={i === 1 ? SIGNAL : PAPER} stroke={i === 1 ? SIGNAL : INK} strokeWidth={LINE.outline} />
      ))}

      {/* Marketing: the unit's customers, with the chosen target ringed. */}
      <path d="M238 148V214" fill="none" {...ink} />
      <rect x={156} y={214} width={164} height={90} fill="none" stroke={RULE2} strokeWidth={1} />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={3.2} fill={inTarget(d) ? SIGNAL : INK3} />
      ))}
      <circle cx={target.cx} cy={target.cy} r={target.r} fill="none" stroke={SIGNAL} strokeWidth={LINE.bold} />

      {tier(38, "Corporate", "Portfolio scope")}
      {tier(130, "Business unit", "Competitive advantage")}
      {tier(254, "Marketing", "Target and mix")}

      <Arrow x1={342} y1={30} x2={342} y2={300} />
      <text transform="translate(350 165) rotate(90)" textAnchor="middle" fontFamily={BODY} fontSize={11.5} fill={INK3}>Capital and direction</text>
      <Arrow x1={374} y1={300} x2={374} y2={30} color={SIGNAL} />
      <text transform="translate(382 165) rotate(90)" textAnchor="middle" fontFamily={BODY} fontSize={11.5} fontWeight={600} fill={SIGNAL}>Customer insight</text>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Principles 1 and 2: the same pair of axes, first a whole market at one
   moment, then one customer over time.
   -------------------------------------------------------------------------- */

const PLOT = { x0: 52, x1: 384, y0: 18, y1: 218 };
const px = (u: number) => r2(PLOT.x0 + u * (PLOT.x1 - PLOT.x0));
const py = (v: number) => r2(PLOT.y1 - v * (PLOT.y1 - PLOT.y0));

function Axes() {
  return (
    <g>
      <Arrow x1={PLOT.x0} y1={PLOT.y1} x2={PLOT.x1} y2={PLOT.y1} />
      <Arrow x1={PLOT.x0} y1={PLOT.y1} x2={PLOT.x0} y2={PLOT.y0} />
      <text x={r2((PLOT.x0 + PLOT.x1) / 2)} y={246} textAnchor="middle" fontFamily={BODY} fontSize={11.5} fill={INK3}>Price sensitivity</text>
      <text transform={`translate(30 ${r2((PLOT.y0 + PLOT.y1) / 2)}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={11.5} fill={INK3}>Feature need</text>
    </g>
  );
}

export function CustomersDiffer() {
  const rnd = seeded(7);
  const centres = [
    { u: 0.2, v: 0.82 },
    { u: 0.82, v: 0.6 },
    { u: 0.42, v: 0.15 },
  ];
  const dots = centres.flatMap((c) =>
    Array.from({ length: 11 }, () => ({
      u: c.u + (rnd() + rnd() - 1) * 0.1,
      v: c.v + (rnd() + rnd() - 1) * 0.12,
    })),
  );
  const mean = {
    u: dots.reduce((s, d) => s + d.u, 0) / dots.length,
    v: dots.reduce((s, d) => s + d.v, 0) / dots.length,
  };
  return (
    <Frame width={400} height={258} label="Customers plotted by price sensitivity and feature need form three separate clusters. The average customer falls in the empty space between them.">
      <Axes />
      {dots.map((d, i) => (
        <circle key={i} cx={px(d.u)} cy={py(d.v)} r={4} fill={INK3} />
      ))}
      <circle cx={px(mean.u)} cy={py(mean.v)} r={6} fill={PAPER} stroke={SIGNAL} strokeWidth={LINE.bold} />
      <Key x={px(mean.u)} y={py(mean.v) + 22} anchor="middle" fill={SIGNAL} size={11.5}>Average customer</Key>
    </Frame>
  );
}

export function CustomersChange() {
  const stages = [
    { u: 0.84, v: 0.2, name: "As a student", dx: 0, dy: 22, anchor: "middle" as const },
    { u: 0.5, v: 0.84, name: "As a new parent", dx: 14, dy: 4, anchor: "start" as const },
    { u: 0.16, v: 0.46, name: "As a retiree", dx: 0, dy: 22, anchor: "middle" as const },
  ];
  const hop = (a: (typeof stages)[number], b: (typeof stages)[number]) => {
    const [ax, ay, bx, by] = [px(a.u), py(a.v), px(b.u), py(b.v)];
    const len = Math.hypot(bx - ax, by - ay);
    const [ux, uy] = [(bx - ax) / len, (by - ay) / len];
    return <Arrow x1={r2(ax + ux * 11)} y1={r2(ay + uy * 11)} x2={r2(bx - ux * 11)} y2={r2(by - uy * 11)} color={SIGNAL} />;
  };
  return (
    <Frame width={400} height={258} label="One customer plotted on the same axes at three life stages: price sensitive with modest needs as a student, high feature need as a new parent, and low price sensitivity as a retiree.">
      <Axes />
      {hop(stages[0], stages[1])}
      {hop(stages[1], stages[2])}
      {stages.map((s) => (
        <g key={s.name}>
          <circle cx={px(s.u)} cy={py(s.v)} r={6} fill={SIGNAL} />
          <Key x={px(s.u) + s.dx} y={py(s.v) + s.dy} anchor={s.anchor} fill={INK} size={11.5}>{s.name}</Key>
        </g>
      ))}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Principles 3 and 4: the four principles as one loop around firm performance.
   -------------------------------------------------------------------------- */

export function PrinciplesLoop() {
  const c = { x: 200, y: 180 };
  const R = 120;
  const arc = (a0: number, a1: number) => {
    const rad = (d: number) => (d * Math.PI) / 180;
    const p = (d: number) => ({ x: r2(c.x + R * Math.cos(rad(d))), y: r2(c.y + R * Math.sin(rad(d))) });
    const [s, e] = [p(a0), p(a1)];
    return (
      <g fill="none" {...ink}>
        <path d={`M${s.x} ${s.y}A${R} ${R} 0 0 1 ${e.x} ${e.y}`} />
        <path d={headAlong(e.x, e.y, -Math.sin(rad(a1)), Math.cos(rad(a1)), 7)} />
      </g>
    );
  };
  const node = (x: number, yy: number, lines: string[], weeks: string) => (
    <g>
      {lines.map((l, i) => (
        <text key={l} x={x} y={yy + i * 15} textAnchor="middle" fontFamily={BODY} fontSize={12.5} fontWeight={600} fill={INK}>{l}</text>
      ))}
      <text x={x} y={yy + lines.length * 15 + 1} textAnchor="middle" fontFamily={BODY} fontSize={11.5} fill={INK3} style={NUM}>{weeks}</text>
    </g>
  );
  return (
    <Frame width={400} height={352} label="A closed loop of the four first principles around firm performance: customers differ, customers change, competitors react, and resources are limited.">
      {arc(-60, -30)}
      {arc(30, 60)}
      {arc(120, 150)}
      {arc(210, 240)}

      <Arrow x1={200} y1={66} x2={200} y2={132} color={INK3} w={1} />
      <Arrow x1={286} y1={180} x2={248} y2={180} color={INK3} w={1} />
      <Arrow x1={200} y1={294} x2={200} y2={228} color={INK3} w={1} />
      <Arrow x1={114} y1={180} x2={152} y2={180} color={INK3} w={1} />

      <circle cx={c.x} cy={c.y} r={44} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
      <text x={c.x} y={c.y - 3} textAnchor="middle" fontFamily={BODY} fontSize={12.5} fontWeight={600} fill={SIGNAL}>Firm</text>
      <text x={c.x} y={c.y + 13} textAnchor="middle" fontFamily={BODY} fontSize={12.5} fontWeight={600} fill={SIGNAL}>performance</text>

      {node(200, 36, ["Customers differ"], "Week 2")}
      {node(334, 170, ["Customers", "change"], "Week 3")}
      {node(200, 316, ["Competitors react"], "Weeks 4 to 9")}
      {node(62, 170, ["Resources", "are limited"], "Weeks 10 to 12")}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Connecting Inputs, Assets, and Financial Outcomes: the chain of effects.
   -------------------------------------------------------------------------- */

export function OutcomeChain() {
  const cols = [
    { head: "Marketing investments", items: ["Advertising", "Sales force", "Product development", "Channel support"] },
    { head: "Market-based assets", items: ["Awareness", "Perceived quality", "Channel coverage", "Installed base"] },
    { head: "Customer behaviors", items: ["Trial", "Repeat purchase", "Share of wallet", "Willingness to pay", "Referrals"] },
    { head: "Financial performance", items: ["Revenue growth", "Gross margin", "Predictable cash flow", "Lower business risk"] },
  ];
  const pitch = 204;
  const w = 168;
  return (
    <Frame width={800} height={176} label="A causal chain in four stages: marketing investments build market-based assets, assets change customer behaviors, and behaviors produce financial performance.">
      {cols.map((col, i) => {
        const x = 10 + i * pitch;
        return (
          <g key={col.head}>
            <text x={x} y={24} fontFamily={BODY} fontSize={14} fontWeight={600} fill={INK}>{col.head}</text>
            <line x1={x} y1={36} x2={x + w} y2={36} stroke={INK} strokeWidth={LINE.outline} />
            {col.items.map((item, k) => (
              <text key={item} x={x} y={62 + k * 25} fontFamily={BODY} fontSize={13.5} fill={INK3}>{item}</text>
            ))}
            {i < cols.length - 1 ? <Arrow x1={x + w + 6} y1={36} x2={x + pitch - 7} y2={36} s={7} /> : null}
          </g>
        );
      })}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   How AI Shopping Agents Compress Search and Switching Costs: fifty offers,
   and how many of them each kind of buyer looks at.
   -------------------------------------------------------------------------- */

export function SearchReach({ buyer }: { buyer: "human" | "agent" }) {
  const human = buyer === "human";
  const seen = human ? 3 : 50;
  const tiles = Array.from({ length: 50 }, (_, i) => ({ i, x: 104 + (i % 10) * 28, y: 20 + Math.floor(i / 10) * 23 }));
  const color = human ? INK : SIGNAL;
  return (
    <Frame
      width={400}
      height={170}
      label={human ? "A human shopper inspects 3 of 50 available offers and stops." : "An AI agent compares all 50 of 50 available offers."}
    >
      {human ? <Person cx={46} cy={66} s={1.25} /> : <Agent cx={46} cy={72} s={1.25} />}
      {tiles.map((t) => (
        <rect key={t.i} x={t.x} y={t.y} width={21} height={15} fill={t.i < seen ? color : PAPER} stroke={t.i < seen ? color : RULE2} strokeWidth={1} />
      ))}
      <text x={104} y={156} fontFamily={BODY} fontSize={12.5} fill={INK3} style={NUM}>
        <tspan fontWeight={600} fill={color}>{`${seen} of 50`}</tspan>
        {human ? " offers inspected" : " offers compared"}
      </text>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Mapping the Capstone Journey: twelve weeks in three groups.
   -------------------------------------------------------------------------- */

export function Roadmap() {
  const groups = [
    { weeks: "Weeks 1 to 4", name: ["Core strategic", "problems"], cells: [["First principles"], ["Heterogeneity and", "positioning"], ["Dynamics and", "lifetime value"], ["Competitive", "reaction"]] },
    { weeks: "Weeks 5 to 9", name: ["Market-based assets", "and commercial levers"], cells: [["Brands and", "reputation"], ["Innovation and", "platforms"], ["Pricing"], ["Channels"], ["B2B account", "strategy"]] },
    { weeks: "Weeks 10 to 12", name: ["Firm-wide", "governance"], cells: [["Resource", "allocation"], ["Global scope and", "sustainability"], ["Marketing and", "finance"]] },
  ];
  const rowH = 64;
  const gap = 12;
  return (
    <Frame width={800} height={3 * rowH + 2 * gap + 4} label="The twelve weeks in three groups: Weeks 1 to 4 on the core strategic problems, Weeks 5 to 9 on market-based assets and commercial levers, and Weeks 10 to 12 on firm-wide governance.">
      {groups.map((g, gi) => {
        const y = 2 + gi * (rowH + gap);
        return (
          <g key={g.weeks}>
            <text x={2} y={y + 16} fontFamily={BODY} fontSize={12} fill={INK3} style={NUM}>{g.weeks}</text>
            {g.name.map((l, i) => (
              <text key={l} x={2} y={y + 35 + i * 16} fontFamily={BODY} fontSize={13} fontWeight={600} fill={INK}>{l}</text>
            ))}
            {g.cells.map((lines, ci) => {
              const k = [0, 4, 9][gi] + ci + 1;
              const first = k === 1;
              const x = 160 + ci * 128;
              return (
                <g key={k}>
                  <rect x={x} y={y} width={122} height={rowH} fill={first ? SIGNAL_SOFT : PAPER} stroke={first ? SIGNAL : INK} strokeWidth={first ? LINE.bold : 1} />
                  <text x={x + 9} y={y + 21} fontFamily={BODY} fontSize={14} fontWeight={600} fill={first ? SIGNAL : INK} style={NUM}>{k}</text>
                  {lines.map((l, i) => (
                    <text key={l} x={x + 9} y={y + 40 + i * 15} fontFamily={BODY} fontSize={12} fill={INK}>{l}</text>
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
    </Frame>
  );
}
