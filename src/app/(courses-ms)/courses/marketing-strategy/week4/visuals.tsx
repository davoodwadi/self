"use client";

import React, { useState } from "react";
import {
  Arrow,
  BODY,
  COUNTER,
  COUNTER_SOFT,
  Frame,
  INK,
  INK2,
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
    <text transform={`translate(${x} ${y}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={12.5} fontWeight={600} fill={INK}>
      {children}
    </text>
  );
}

const money = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(Math.round(v)).toLocaleString("en-US")}`;

/* --------------------------------------------------------------------------
   Small drawn products for the competitive rings, each centred on (x, y) and
   about 32 tall.
   -------------------------------------------------------------------------- */

type G = { x: number; y: number; stroke?: string; fill?: string };
const gs = (stroke: string) => ({ stroke, strokeWidth: 1.1, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

function Can({ x, y, stroke = INK, fill = PAPER }: G) {
  return (
    <g {...gs(stroke)}>
      <rect x={x - 9} y={y - 15} width={18} height={30} rx={3} fill={fill} />
      <line x1={x - 9} y1={y - 11} x2={x + 9} y2={y - 11} />
      <line x1={x - 9} y1={y + 11} x2={x + 9} y2={y + 11} />
      <rect x={x - 9} y={y - 4} width={18} height={7} fill={stroke} stroke="none" />
    </g>
  );
}

function SlimCan({ x, y, stroke = INK, fill = PAPER }: G) {
  return (
    <g {...gs(stroke)}>
      <rect x={x - 6} y={y - 17} width={12} height={34} rx={2.5} fill={fill} />
      <line x1={x - 6} y1={y - 13} x2={x + 6} y2={y - 13} />
      <path d={`M${x - 3} ${y - 6}L${x + 2} ${y - 1}L${x - 2} ${y + 1}L${x + 3} ${y + 7}`} fill="none" />
    </g>
  );
}

function Bottle({ x, y, stroke = INK, fill = PAPER }: G) {
  return (
    <g {...gs(stroke)}>
      <path d={`M${x - 3} ${y - 17}H${x + 3}V${y - 10}Q${x + 8} ${y - 7} ${x + 8} ${y - 1}V${y + 16}H${x - 8}V${y - 1}Q${x - 8} ${y - 7} ${x - 3} ${y - 10}Z`} fill={fill} />
      <line x1={x - 8} y1={y + 2} x2={x + 8} y2={y + 2} />
      <line x1={x - 8} y1={y + 9} x2={x + 8} y2={y + 9} />
    </g>
  );
}

function Carton({ x, y, stroke = INK, fill = PAPER }: G) {
  return (
    <g {...gs(stroke)}>
      <path d={`M${x - 8} ${y - 7}L${x - 4} ${y - 15}H${x + 4}L${x + 8} ${y - 7}V${y + 16}H${x - 8}Z`} fill={fill} />
      <line x1={x - 8} y1={y - 7} x2={x + 8} y2={y - 7} />
      <line x1={x - 4} y1={y - 17} x2={x + 4} y2={y - 17} />
      <circle cx={x} cy={y + 4} r={3.5} fill="none" />
    </g>
  );
}

function Cup({ x, y, stroke = INK, fill = PAPER }: G) {
  return (
    <g {...gs(stroke)}>
      <path d={`M${x - 8} ${y - 11}H${x + 8}L${x + 6} ${y + 16}H${x - 6}Z`} fill={fill} />
      <rect x={x - 10} y={y - 15} width={20} height={4} rx={1.5} fill={fill} />
      <path d={`M${x - 7.3} ${y - 1}H${x + 7.3}L${x + 6.6} ${y + 7}H${x - 6.6}Z`} fill={stroke} stroke="none" />
    </g>
  );
}

function Glass({ x, y, stroke = INK }: G) {
  return (
    <g {...gs(stroke)}>
      <path d={`M${x - 8.4} ${y - 2}H${x + 8.4}L${x + 7} ${y + 16}H${x - 7}Z`} fill={PAPER3} stroke="none" />
      <path d={`M${x - 10} ${y - 15}L${x - 7} ${y + 16}H${x + 7}L${x + 10} ${y - 15}`} fill="none" />
      <line x1={x - 8.4} y1={y - 2} x2={x + 8.4} y2={y - 2} />
    </g>
  );
}

function ChocolateBar({ x, y, stroke = INK }: G) {
  return (
    <g {...gs(stroke)}>
      <rect x={x - 17} y={y - 9} width={20} height={18} fill={PAPER3} />
      <line x1={x - 10.3} y1={y - 9} x2={x - 10.3} y2={y + 9} />
      <line x1={x - 3.7} y1={y - 9} x2={x - 3.7} y2={y + 9} />
      <line x1={x - 17} y1={y} x2={x + 3} y2={y} />
      <path d={`M${x + 3} ${y - 11}H${x + 17}V${y + 11}H${x + 3}L${x + 6} ${y + 7}L${x + 3} ${y + 3}L${x + 6} ${y - 1}L${x + 3} ${y - 5}L${x + 6} ${y - 8}Z`} fill={PAPER} />
    </g>
  );
}

function ChipsBag({ x, y, stroke = INK }: G) {
  return (
    <g {...gs(stroke)}>
      <path d={`M${x - 11} ${y - 13}H${x + 11}Q${x + 14} ${y} ${x + 11} ${y + 13}H${x - 11}Q${x - 14} ${y} ${x - 11} ${y - 13}Z`} fill={PAPER} />
      <path d={`M${x - 11} ${y - 13}L${x - 9} ${y - 17}L${x - 6} ${y - 13}L${x - 3} ${y - 17}L${x} ${y - 13}L${x + 3} ${y - 17}L${x + 6} ${y - 13}L${x + 9} ${y - 17}L${x + 11} ${y - 13}`} fill="none" />
      <path d={`M${x - 11} ${y + 13}L${x - 9} ${y + 17}L${x - 6} ${y + 13}L${x - 3} ${y + 17}L${x} ${y + 13}L${x + 3} ${y + 17}L${x + 6} ${y + 13}L${x + 9} ${y + 17}L${x + 11} ${y + 13}`} fill="none" />
      <ellipse cx={x} cy={y} rx={5} ry={3.5} fill={PAPER3} />
    </g>
  );
}

/* --------------------------------------------------------------------------
   Defining the Competitive Arena From the Customer's Perspective: rings of
   competitors around the firm's zero-sugar cola, from an identical rival can
   to anything that claims the same spending money.
   -------------------------------------------------------------------------- */

export function CompetitiveRings() {
  const cx = 246;
  const cy = 258;
  const radii = [46, 94, 142, 190, 238];
  const bands = [
    { name: "Product form", basis: "same specifications" },
    { name: "Category", basis: "same broad category" },
    { name: "Generic", basis: "same underlying need" },
    { name: "Budget", basis: "same spending money" },
  ];
  const at = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return { x: r2(cx + r * Math.cos(a)), y: r2(cy - r * Math.sin(a)) };
  };
  const mid = (i: number) => (radii[i] + radii[i + 1]) / 2;
  const items: { band: number; deg: number; draw: (p: { x: number; y: number }) => React.ReactNode }[] = [
    { band: 0, deg: 34, draw: (p) => <Can {...p} stroke={COUNTER} fill={COUNTER_SOFT} /> },
    { band: 0, deg: 146, draw: (p) => <Can {...p} stroke={COUNTER} fill={COUNTER_SOFT} /> },
    { band: 1, deg: 24, draw: (p) => <Bottle {...p} /> },
    { band: 1, deg: 50, draw: (p) => <Carton {...p} /> },
    { band: 1, deg: 150, draw: (p) => <SlimCan {...p} /> },
    { band: 2, deg: 28, draw: (p) => <Cup {...p} /> },
    { band: 2, deg: 152, draw: (p) => <Glass {...p} /> },
    { band: 3, deg: 24, draw: (p) => <ChocolateBar {...p} /> },
    { band: 3, deg: 156, draw: (p) => <ChipsBag {...p} /> },
  ];

  return (
    <Frame
      width={492}
      height={282}
      label="Concentric half rings of competitors around the firm's zero-sugar cola. The innermost ring holds near-identical rival cola cans: product-form competitors with the same specifications. The next ring holds sparkling water, iced tea and an energy drink: category competitors. The third ring holds coffee and a glass of tap water, which meet the same underlying need: generic competitors. The outer ring holds a chocolate bar and a bag of chips, which claim the same spending money: budget competitors."
    >
      {[...radii].reverse().map((r, k) => {
        const i = radii.length - 1 - k;
        const fill = i === 0 ? SIGNAL_SOFT : i % 2 === 1 ? PAPER3 : PAPER;
        return (
          <path
            key={r}
            d={`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`}
            fill={fill}
            stroke={i === 0 ? SIGNAL : RULE2}
            strokeWidth={i === 0 ? LINE.outline : 1}
          />
        );
      })}
      <line x1={cx - radii[4] - 8} y1={cy} x2={cx + radii[4] + 8} y2={cy} stroke={INK} strokeWidth={1} />

      <Can x={cx} y={cy - 24} stroke={SIGNAL} fill={SIGNAL_SOFT} />
      <T x={cx} y={cy + 17} anchor="middle" weight={600} fill={SIGNAL}>The firm&apos;s brand</T>

      {bands.map((b, i) => (
        <g key={b.name}>
          <T x={cx} y={r2(cy - mid(i) - 3)} anchor="middle" size={13} weight={600} fill={INK}>{b.name}</T>
          <T x={cx} y={r2(cy - mid(i) + 12)} anchor="middle" size={11.5}>{b.basis}</T>
        </g>
      ))}

      {items.map((it, k) => (
        <g key={k}>{(() => {
          const pt = at(mid(it.band), it.deg);
          return <g transform={`translate(${pt.x} ${pt.y}) scale(1.15)`}>{it.draw({ x: 0, y: 0 })}</g>;
        })()}</g>
      ))}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Industry Profit Pools and Porter's Five Forces: four outside forces press
   on the rivalry among incumbents, which sets the industry's margin.
   -------------------------------------------------------------------------- */

function ForceBox({ x, y, w, h, name, line }: { x: number; y: number; w: number; h: number; name: string; line: [string, string] }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={PAPER} stroke={INK} strokeWidth={LINE.outline} />
      <T x={x + w / 2} y={y + 22} anchor="middle" size={13} weight={600} fill={INK}>{name}</T>
      <T x={x + w / 2} y={y + 40} anchor="middle" size={12}>{line[0]}</T>
      <T x={x + w / 2} y={y + 54} anchor="middle" size={12}>{line[1]}</T>
    </g>
  );
}

export function FiveForces() {
  const bw = 172;
  const bh = 66;
  const c = { x: 195, y: 128, w: 170, h: 96 };
  return (
    <Frame
      width={560}
      height={356}
      label="Porter's five forces. In the centre, rivalry among incumbents sets industry margin potential. Four forces press in on it: the threat of new entrants from above, the threat of substitutes from below, supplier bargaining power from the left and buyer bargaining power from the right."
    >
      <ForceBox x={194} y={6} w={bw} h={bh} name="Threat of new entrants" line={["Scale, capital, licensing,", "loyalty, channel access"]} />
      <ForceBox x={194} y={284} w={bw} h={bh} name="Threat of substitutes" line={["Same need met at a better", "price-performance ratio"]} />
      <ForceBox x={2} y={143} w={152} h={bh} name="Supplier power" line={["Concentrated suppliers", "can integrate forward"]} />
      <ForceBox x={406} y={143} w={152} h={bh} name="Buyer power" line={["Concentrated buyers", "can integrate backward"]} />

      <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.bold} />
      <T x={c.x + c.w / 2} y={c.y + 24} anchor="middle" size={13} weight={600} fill={INK}>Incumbent rivalry</T>
      <line x1={c.x + 22} y1={c.y + 38} x2={c.x + c.w - 22} y2={c.y + 38} stroke={SIGNAL} strokeWidth={LINE.hair} />
      <T x={c.x + c.w / 2} y={c.y + 58} anchor="middle" size={13} weight={600} fill={SIGNAL}>Industry margin</T>
      <T x={c.x + c.w / 2} y={c.y + 74} anchor="middle" size={13} weight={600} fill={SIGNAL}>potential</T>

      <Arrow x1={280} y1={74} x2={280} y2={c.y - 4} w={LINE.bold} s={8} />
      <Arrow x1={280} y1={282} x2={280} y2={c.y + c.h + 4} w={LINE.bold} s={8} />
      <Arrow x1={156} y1={176} x2={c.x - 4} y2={176} w={LINE.bold} s={8} />
      <Arrow x1={404} y1={176} x2={c.x + c.w + 4} y2={176} w={LINE.bold} s={8} />
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Simultaneous Pricing Traps and the Prisoner's Dilemma: a two-by-two payoff
   matrix. Each firm keeps 40 loyal buyers and splits the switchers when
   prices match, while a lone price cutter takes every switcher. Students
   change the size of the switcher pool and watch the best responses flip.
   -------------------------------------------------------------------------- */

const PD = { loyal: 40, cost: 20, hi: 100, lo: 80 };

function pdPayoffs(s: number) {
  const m = { hold: PD.hi - PD.cost, cut: PD.lo - PD.cost };
  // [A action][B action] = [A profit, B profit]
  return {
    hold: { hold: [(PD.loyal + s / 2) * m.hold, (PD.loyal + s / 2) * m.hold], cut: [PD.loyal * m.hold, (PD.loyal + s) * m.cut] },
    cut: { hold: [(PD.loyal + s) * m.cut, PD.loyal * m.hold], cut: [(PD.loyal + s / 2) * m.cut, (PD.loyal + s / 2) * m.cut] },
  } as Record<"hold" | "cut", Record<"hold" | "cut", [number, number]>>;
}

export function PayoffLab() {
  const [s, setS] = useState(60);
  const p = pdPayoffs(s);
  const acts = ["hold", "cut"] as const;
  const name = { hold: "Hold $100", cut: "Cut to $80" };
  const G = { x0: 150, y0: 64, cw: 160, ch: 112 };
  const cellX = (j: number) => G.x0 + j * G.cw;
  const cellY = (i: number) => G.y0 + i * G.ch;

  const eq = acts.flatMap((a, i) =>
    acts.map((b, j) => {
      const aOk = p[a][b][0] >= p[a === "hold" ? "cut" : "hold"][b][0];
      const bOk = p[a][b][1] >= p[a][b === "hold" ? "cut" : "hold"][1];
      return aOk && bOk ? { a, b, i, j } : null;
    }),
  ).filter((e): e is { a: "hold" | "cut"; b: "hold" | "cut"; i: number; j: number } => e !== null);
  const eqText =
    eq.length === 2 ? "Equilibrium: both hold or both cut" : eq[0].a === "cut" ? "Equilibrium: both cut" : "Equilibrium: both hold";

  return (
    <div>
      <Frame
        width={480}
        height={360}
        label={`A payoff matrix for two rivals choosing to hold price at $100 or cut to $80. Each keeps 40 loyal buyers, unit cost is $20, and ${s} switchers go to the cheaper firm or split evenly. Both holding earns ${money(p.hold.hold[0])} each. Both cutting earns ${money(p.cut.cut[0])} each. A lone cutter earns ${money(p.cut.hold[0])} while the firm that held earns ${money(p.cut.hold[1])}. ${eqText}.`}
      >
        <T x={G.x0 + G.cw} y={18} anchor="middle" size={12.5} weight={600} fill={COUNTER}>Firm B</T>
        <T x={G.x0 - 12} y={G.y0 - 12} anchor="end" size={12.5} weight={600} fill={SIGNAL}>Firm A</T>
        {acts.map((b, j) => (
          <T key={b} x={cellX(j) + G.cw / 2} y={G.y0 - 12} anchor="middle" weight={600} fill={INK}>{name[b]}</T>
        ))}
        {acts.map((a, i) => (
          <T key={a} x={G.x0 - 12} y={cellY(i) + G.ch / 2 + 4} anchor="end" weight={600} fill={INK}>{name[a]}</T>
        ))}

        {acts.map((a, i) =>
          acts.map((b, j) => {
            const x = cellX(j);
            const y = cellY(i);
            const isEq = eq.some((e) => e.i === i && e.j === j);
            return (
              <g key={`${a}${b}`}>
                <rect x={x} y={y} width={G.cw} height={G.ch} fill={isEq ? PAPER3 : PAPER} stroke={INK} strokeWidth={1} />
                <line x1={x} y1={y + G.ch} x2={x + G.cw} y2={y} stroke={RULE2} strokeWidth={LINE.hair} />
                <T x={x + 14} y={y + G.ch - 16} size={15} weight={600} fill={SIGNAL}>{money(p[a][b][0])}</T>
                <T x={x + G.cw - 14} y={y + 28} anchor="end" size={15} weight={600} fill={COUNTER}>{money(p[a][b][1])}</T>
              </g>
            );
          }),
        )}
        {eq.map((e) => (
          <rect key={`${e.i}${e.j}`} x={cellX(e.j) + 1.5} y={cellY(e.i) + 1.5} width={G.cw - 3} height={G.ch - 3} fill="none" stroke={INK} strokeWidth={2.5} />
        ))}

        {/* Firm A's best response in each column: a vertical arrow toward the better row */}
        {acts.map((b, j) => {
          const d = p.cut[b][0] - p.hold[b][0];
          if (d === 0) return null;
          const x = cellX(j) + 104;
          const yb = G.y0 + G.ch;
          return d > 0 ? <Arrow key={b} x1={x} y1={yb - 20} x2={x} y2={yb + 7} color={SIGNAL} w={LINE.bold} s={7} /> : <Arrow key={b} x1={x} y1={yb + 7} x2={x} y2={yb - 20} color={SIGNAL} w={LINE.bold} s={7} />;
        })}
        {/* Firm B's best response in each row: a horizontal arrow toward the better column */}
        {acts.map((a, i) => {
          const d = p[a].cut[1] - p[a].hold[1];
          if (d === 0) return null;
          const y = cellY(i) + 52;
          const xb = G.x0 + G.cw;
          return d > 0 ? <Arrow key={a} x1={xb - 22} y1={y} x2={xb + 22} y2={y} color={COUNTER} w={LINE.bold} s={7} /> : <Arrow key={a} x1={xb + 22} y1={y} x2={xb - 22} y2={y} color={COUNTER} w={LINE.bold} s={7} />;
        })}

        <T x={G.x0} y={G.y0 + 2 * G.ch + 26} weight={600} fill={INK}>{eqText}</T>
        <T x={G.x0} y={G.y0 + 2 * G.ch + 44}>{`Highest joint profit: both hold, ${money(p.hold.hold[0] * 2)}`}</T>
        <T x={G.x0} y={G.y0 + 2 * G.ch + 62}>Each firm keeps 40 loyal buyers, unit cost $20</T>
      </Frame>
      <Slider label="Price-sensitive switchers" value={s} min={0} max={100} step={10} onChange={setS} labelWidth="10.5rem" />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Sequential Moves, Credible Commitments, and Market Signaling: the
   incumbent decides on capacity, then the entrant decides whether to enter.
   Solving backward, the entrant stays out after an expansion, so the
   incumbent expands.
   -------------------------------------------------------------------------- */

export function EntryTree() {
  const inc = { x: 64, y: 160 };
  const ent = [
    { x: 262, y: 92, move: "Expand capacity", chosen: true },
    { x: 262, y: 228, move: "Hold capacity", chosen: false },
  ];
  const leaves = [
    { from: 0, y: 56, move: "Enter", pay: [2, -2], chosen: false },
    { from: 0, y: 128, move: "Stay out", pay: [8, 0], chosen: true },
    { from: 1, y: 192, move: "Enter", pay: [5, 3], chosen: true },
    { from: 1, y: 264, move: "Stay out", pay: [10, 0], chosen: false },
  ];
  const lx = 420;
  const colI = 482;
  const colE = 548;
  const pay = (v: number) => (v < 0 ? `−${Math.abs(v)}` : String(v));

  return (
    <Frame
      width={580}
      height={340}
      label="A two-stage game tree. First the incumbent chooses to expand capacity or hold capacity. Then a potential entrant chooses to enter or stay out. Profits in millions of dollars for incumbent and entrant: expand then enter gives 2 and minus 2, expand then stay out gives 8 and 0, hold then enter gives 5 and 3, hold then stay out gives 10 and 0. Solving backward, the entrant stays out after an expansion and enters otherwise, so the incumbent expands and earns 8."
    >
      <T x={(colI + colE) / 2} y={14} anchor="middle" size={12}>Profit, $ millions</T>
      <T size={12.5} x={colI} y={32} anchor="middle" weight={600} fill={SIGNAL}>Incumbent</T>
      <T size={12.5} x={colE} y={32} anchor="middle" weight={600} fill={COUNTER}>Entrant</T>

      {ent.map((e) => (
        <g key={e.move}>
          <line x1={inc.x} y1={inc.y} x2={e.x} y2={e.y} stroke={e.chosen ? SIGNAL : RULE2} strokeWidth={e.chosen ? 2.5 : 1.25} />
          <T size={12.5} x={150} y={e.y < inc.y ? 110 : 218} anchor="end" weight={600} fill={e.chosen ? SIGNAL : INK3}>{e.move}</T>
        </g>
      ))}
      {leaves.map((l, k) => {
        const e = ent[l.from];
        const best = l.chosen && e.chosen;
        return (
          <g key={k}>
            <line x1={e.x} y1={e.y} x2={lx} y2={l.y} stroke={l.chosen ? COUNTER : RULE2} strokeWidth={l.chosen ? 2.5 : 1.25} />
            <T size={12.5} x={r2((e.x + lx) / 2) + 4} y={r2((e.y + l.y) / 2) + (l.y < e.y ? -9 : 17)} anchor="middle" fill={l.chosen ? COUNTER : INK3} weight={l.chosen ? 600 : 400}>{l.move}</T>
            <circle cx={lx} cy={l.y} r={3.5} fill={l.chosen ? INK : RULE2} />
            {best ? <rect x={colI - 28} y={l.y - 17} width={colE - colI + 50} height={26} fill={PAPER3} stroke={INK} strokeWidth={1.5} /> : null}
            <T x={colI} y={l.y + 5} anchor="middle" size={14} weight={600} fill={best ? SIGNAL : INK3}>{pay(l.pay[0])}</T>
            <T x={colE} y={l.y + 5} anchor="middle" size={14} weight={600} fill={best ? COUNTER : INK3}>{pay(l.pay[1])}</T>
          </g>
        );
      })}

      <circle cx={inc.x} cy={inc.y} r={9} fill={SIGNAL} />
      <T size={12.5} x={inc.x} y={inc.y + 28} anchor="middle" weight={600} fill={SIGNAL}>Incumbent</T>
      {ent.map((e) => (
        <g key={e.move}>
          <circle cx={e.x} cy={e.y} r={8} fill={PAPER} stroke={COUNTER} strokeWidth={2} />
          <T size={12.5} x={e.x} y={e.y + (e.y < inc.y ? -16 : 27)} anchor="middle" weight={600} fill={COUNTER}>Entrant</T>
        </g>
      ))}

      <line x1={24} y1={300} x2={556} y2={300} stroke={RULE} strokeWidth={LINE.hair} />
      <T size={12.5} x={inc.x} y={318} anchor="middle" fill={INK}>Stage 1</T>
      <T size={12.5} x={262} y={318} anchor="middle" fill={INK}>Stage 2</T>
      <path d={`M${colE} 330H${44}`} fill="none" stroke={INK} strokeWidth={LINE.outline} />
      <path d={head.left(40, 330, 7)} fill="none" stroke={INK} strokeWidth={LINE.outline} strokeLinejoin="round" strokeLinecap="round" />
      <rect x={250} y={322} width={124} height={16} fill={PAPER} />
      <T size={12.5} x={312} y={334} anchor="middle" weight={600} fill={INK}>Reason backward</T>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Asymmetric Motivation and Disruptive Entry: performance over time. The
   incumbent's sustaining improvements climb past what mainstream customers
   can use, while a low-end entrant starts below and climbs faster into the
   mainstream band.
   -------------------------------------------------------------------------- */

export function DisruptionPaths() {
  const P = { x0: 54, x1: 548, y0: 20, y1: 290 };
  const band = (x: number, off: number) => r2(200 - ((x - P.x0) / (P.x1 - P.x0)) * 50 + off);
  const bandPath = `M${P.x0} ${band(P.x0, -16)}L${P.x1} ${band(P.x1, -16)}L${P.x1} ${band(P.x1, 16)}L${P.x0} ${band(P.x0, 16)}Z`;
  const inc = `M${P.x0} 196C200 160 380 90 ${P.x1} 40`;
  const dis = `M130 280C300 268 420 220 ${P.x1} 140`;
  const cross = { x: 495, y: 171 };
  const ox = 530;

  return (
    <Frame
      width={580}
      height={330}
      label="Performance plotted against time. A grey band shows the performance mainstream customers can use, rising slowly. The incumbent's sustaining improvements start inside the band and climb steeply above it, overshooting mainstream needs. A low-end disruptor starts far below the band in an overlooked niche and climbs faster, entering the mainstream band later at a lower cost base."
    >
      <path d={bandPath} fill={PAPER3} />
      <T size={12.5} x={180} y={182} weight={600} fill={INK}>What mainstream customers can use</T>

      <path d={inc} fill="none" stroke={SIGNAL} strokeWidth={2.5} strokeLinecap="round" />
      <T size={12.5} x={300} y={104} anchor="end" weight={600} fill={SIGNAL}>Incumbent: sustaining improvements</T>

      <path d={dis} fill="none" stroke={COUNTER} strokeWidth={2.5} strokeLinecap="round" />
      <T size={12.5} x={70} y={238} weight={600} fill={COUNTER}>Low-end disruptor</T>
      <T size={12.5} x={70} y={253} fill={INK2}>starts in an overlooked niche</T>

      {/* Overshoot: the gap between what the incumbent offers and what the mainstream can use */}
      <line x1={ox} y1={50} x2={ox} y2={band(ox, -16) - 3} stroke={INK} strokeWidth={1} />
      <line x1={ox - 5} y1={50} x2={ox + 5} y2={50} stroke={INK} strokeWidth={1} />
      <line x1={ox - 5} y1={band(ox, -16) - 3} x2={ox + 5} y2={band(ox, -16) - 3} stroke={INK} strokeWidth={1} />
      <T size={12.5} x={ox - 8} y={96} anchor="end" fill={INK}>Overshoot</T>

      <circle cx={cross.x} cy={cross.y} r={5} fill={COUNTER} />
      <line x1={cross.x} y1={cross.y + 7} x2={cross.x} y2={228} stroke={INK} strokeWidth={LINE.hair} />
      <T size={12.5} x={P.x1} y={242} anchor="end" fill={INK}>Meets mainstream needs</T>
      <T size={12.5} x={P.x1} y={257} anchor="end" fill={INK}>at a lower cost base</T>

      <line x1={P.x0} y1={P.y1} x2={P.x1} y2={P.y1} stroke={INK} strokeWidth={1} />
      <line x1={P.x0} y1={P.y0} x2={P.x0} y2={P.y1} stroke={INK} strokeWidth={1} />
      <path d={head.right(P.x1 + 6, P.y1, 6)} fill="none" stroke={INK} strokeWidth={1} />
      <path d={head.up(P.x0, P.y0 - 6, 6)} fill="none" stroke={INK} strokeWidth={1} />
      <T size={12.5} x={r2((P.x0 + P.x1) / 2)} y={P.y1 + 22} anchor="middle" weight={600} fill={INK}>Time</T>
      <YName x={30} y={r2((P.y0 + P.y1) / 2)}>Performance</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Competing When AI Agents Benchmark Rivals Simultaneously: a human buyer
   sees the few sellers inside a local awareness pocket, so a mediocre
   regional brand wins. An AI agent scores twenty sellers side by side, and
   the same regional brand ranks thirteenth.
   -------------------------------------------------------------------------- */

function Shop({ x, y, stroke = INK, fill = PAPER, faint = false }: { x: number; y: number; stroke?: string; fill?: string; faint?: boolean }) {
  const c = faint ? RULE2 : stroke;
  return (
    <g stroke={c} strokeWidth={1.1} strokeLinejoin="round" fill={faint ? PAPER : fill}>
      <rect x={x - 12} y={y - 5} width={24} height={17} />
      <path d={`M${x - 14} ${y - 5}L${x - 11} ${y - 13}H${x + 11}L${x + 14} ${y - 5}Z`} fill={faint ? PAPER : c} />
      <rect x={x - 3.5} y={y + 2} width={7} height={10} fill={PAPER} />
    </g>
  );
}

const SCORES = [96, 93, 91, 89, 88, 86, 84, 83, 81, 79, 77, 75, 72, 70, 67, 64, 61, 58, 54, 50];
const REGIONAL = 12;

export function AgentBenchmark() {
  const pocket = { x: 168, y: 176, r: 82 };
  const distant: [number, number][] = [[42, 62], [312, 54], [350, 150], [30, 270], [326, 262], [250, 290], [96, 300], [210, 48]];
  const rows = { x0: 556, x1: 760, y0: 56, pitch: 11.4 };
  const bx = (v: number) => r2(rows.x0 + ((v - 40) / 60) * (rows.x1 - rows.x0));
  const agent = { x: 470, y: 176 };

  return (
    <Frame
      width={800}
      height={324}
      label="Two ways a buyer finds sellers. On the left, a human buyer sees only the sellers inside a small local awareness pocket, where a regional brand is the obvious choice, while better distant rivals stay out of view. On the right, an AI agent scores twenty national and niche sellers side by side on specifications, warranty, delivery and reviews, and the same regional brand ranks thirteenth."
    >
      <T x={18} y={20} size={12.5} weight={600} fill={INK}>A human buyer searches locally</T>
      <circle cx={pocket.x} cy={pocket.y} r={pocket.r} fill={PAPER3} stroke={RULE2} strokeWidth={1} />
      <T x={pocket.x} y={pocket.y - pocket.r - 8} anchor="middle" size={11}>Local awareness pocket</T>
      {distant.map(([x, y], i) => (
        <Shop key={i} x={x} y={y} faint />
      ))}
      <T x={326} y={210} anchor="middle" size={11}>Better rivals</T>
      <T x={326} y={224} anchor="middle" size={11}>out of view</T>
      <Shop x={pocket.x + 40} y={pocket.y + 36} />
      <Shop x={pocket.x - 42} y={pocket.y - 24} stroke={COUNTER} fill={COUNTER_SOFT} />
      <T x={pocket.x - 42} y={pocket.y - 46} anchor="middle" weight={600} fill={COUNTER}>Regional brand</T>
      <Person cx={pocket.x + 18} cy={pocket.y - 6} s={0.78} />

      <line x1={400} y1={12} x2={400} y2={312} stroke={RULE2} strokeWidth={1} />

      <T x={426} y={20} size={12.5} weight={600} fill={INK}>An AI agent benchmarks 20 sellers at once</T>
      <Agent cx={agent.x} cy={agent.y} s={0.95} />
      {SCORES.map((v, i) => {
        const y = r2(rows.y0 + i * rows.pitch);
        return <line key={i} x1={agent.x + 22} y1={agent.y} x2={rows.x0 - 4} y2={y} stroke={RULE} strokeWidth={LINE.hair} />;
      })}
      {SCORES.map((v, i) => {
        const y = r2(rows.y0 + i * rows.pitch);
        const reg = i === REGIONAL;
        return (
          <g key={i}>
            <rect x={rows.x0} y={y - 4} width={bx(v) - rows.x0} height={8} fill={reg ? COUNTER : SIGNAL_SOFT} stroke={reg ? COUNTER : SIGNAL} strokeWidth={0.8} />
          </g>
        );
      })}
      <T x={bx(SCORES[REGIONAL]) + 8} y={r2(rows.y0 + REGIONAL * rows.pitch + 4)} weight={600} fill={COUNTER}>Regional brand</T>
      <line x1={rows.x0} y1={292} x2={rows.x1} y2={292} stroke={INK} strokeWidth={1} />
      <T x={r2((rows.x0 + rows.x1) / 2)} y={308} anchor="middle" weight={600} fill={INK}>Specs, warranty, delivery, reviews</T>
    </Frame>
  );
}
