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
import { Agent, Person } from "../_visuals/objects";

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
   Structural Characteristics of B2B Demand: derived demand and the bullwhip.
   A small drop in retail car purchases travels upstream. Each tier cuts
   its orders harder than its own sales fell, so steel, chip and machine-tool
   orders contract far more steeply than the car market itself.
   -------------------------------------------------------------------------- */

const GROUND = 104;

function Lathe({ cx }: { cx: number }) {
  return (
    <g {...ink}>
      <rect x={cx - 26} y={94} width={6} height={10} fill={PAPER} />
      <rect x={cx + 20} y={94} width={6} height={10} fill={PAPER} />
      <rect x={cx - 31} y={86} width={62} height={8} fill={PAPER} />
      <rect x={cx - 31} y={60} width={19} height={26} fill={PAPER3} />
      <rect x={cx - 12} y={66} width={6} height={14} fill={PAPER} />
      <rect x={cx - 6} y={70} width={22} height={6} fill={PAPER} />
      <path d={`M${cx + 16} ${73}L${cx + 20} ${70}H${cx + 28}V${86}H${cx + 20}V${76}Z`} fill={PAPER} />
    </g>
  );
}

function Chip({ cx }: { cx: number }) {
  const top = 64;
  const s = 34;
  const pins = [-10.5, -3.5, 3.5, 10.5];
  return (
    <g {...ink}>
      {pins.map((d) => (
        <g key={d} strokeWidth={1.1}>
          <line x1={cx + d} x2={cx + d} y1={top - 5} y2={top} />
          <line x1={cx + d} x2={cx + d} y1={top + s} y2={top + s + 5} />
          <line x1={cx - s / 2 - 5} x2={cx - s / 2} y1={top + s / 2 + d} y2={top + s / 2 + d} />
          <line x1={cx + s / 2} x2={cx + s / 2 + 5} y1={top + s / 2 + d} y2={top + s / 2 + d} />
        </g>
      ))}
      <rect x={cx - s / 2} y={top} width={s} height={s} fill={PAPER} />
      <rect x={cx - 8} y={top + 9} width={16} height={16} fill={PAPER3} />
    </g>
  );
}

function Coil({ cx }: { cx: number }) {
  const ccx = cx - 6;
  return (
    <g {...ink}>
      <rect x={ccx} y={GROUND - 4} width={36} height={4} fill={PAPER} />
      <circle cx={ccx} cy={81} r={22} fill={PAPER3} />
      <circle cx={ccx} cy={81} r={15} fill="none" strokeWidth={LINE.hair} />
      <circle cx={ccx} cy={81} r={6} fill={PAPER} />
    </g>
  );
}

function gearPath(cx: number, cy: number, rOut: number, rIn: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    for (const [r, da] of [
      [rIn, -0.27],
      [rOut, -0.13],
      [rOut, 0.13],
      [rIn, 0.27],
    ] as const) {
      pts.push(`${r2(cx + r * Math.cos(a + da * step))} ${r2(cy + r * Math.sin(a + da * step))}`);
    }
  }
  return `M${pts.join("L")}Z`;
}

function Gear({ cx }: { cx: number }) {
  return (
    <g {...ink}>
      <path d={gearPath(cx, 81, 23, 17, 9)} fill={PAPER3} />
      <circle cx={cx} cy={81} r={6} fill={PAPER} />
    </g>
  );
}

function Plant({ cx }: { cx: number }) {
  return (
    <g {...ink}>
      <rect x={cx + 14} y={58} width={7} height={18} fill={PAPER} />
      <path d={`M${cx - 30} ${GROUND}V80L${cx - 15} 72V80L${cx} 72V80L${cx + 15} 72V80H${cx + 30}V${GROUND}Z`} fill={PAPER3} />
      <rect x={cx - 6} y={88} width={12} height={16} fill={PAPER} />
    </g>
  );
}

function Car({ cx }: { cx: number }) {
  return (
    <g {...ink}>
      <path
        d={`M${cx - 31} 96V87Q${cx - 31} 82 ${cx - 25} 81L${cx - 15} 79L${cx - 7} 70H${cx + 10}L${cx + 18} 79L${cx + 26} 81Q${cx + 31} 82 ${cx + 31} 88V96Z`}
        fill={PAPER}
      />
      <path d={`M${cx - 11} 79L${cx - 5} 73.5H${cx + 1}V79Z`} fill={PAPER3} strokeWidth={1} />
      <path d={`M${cx + 4} 73.5H${cx + 9}L${cx + 14} 79H${cx + 4}Z`} fill={PAPER3} strokeWidth={1} />
      <circle cx={cx - 17} cy={97} r={7} fill={PAPER3} />
      <circle cx={cx + 17} cy={97} r={7} fill={PAPER3} />
    </g>
  );
}

const WHIP: { cx: number; name: [string, string]; pct: number; Glyph: (p: { cx: number }) => React.ReactElement }[] = [
  { cx: 92, name: ["Machine-tool", "orders"], pct: -55, Glyph: Lathe },
  { cx: 215, name: ["Chip", "orders"], pct: -35, Glyph: Chip },
  { cx: 338, name: ["Steel", "orders"], pct: -30, Glyph: Coil },
  { cx: 461, name: ["Component", "orders"], pct: -20, Glyph: Gear },
  { cx: 584, name: ["Vehicle", "production"], pct: -10, Glyph: Plant },
  { cx: 707, name: ["Retail car", "purchases"], pct: -4, Glyph: Car },
];

export function DemandWhip() {
  const zero = 158;
  const k = 2.3;
  return (
    <Frame
      width={800}
      height={314}
      label="A small drop in retail car purchases travels upstream and grows at every tier. Retail car purchases fall 4 percent from last year, vehicle production falls 10 percent, component orders fall 20 percent, steel orders fall 30 percent, chip orders fall 35 percent and machine-tool orders fall 55 percent."
    >
      <T x={400} y={20} anchor="middle" weight={600} fill={INK} size={13}>Demand signal travels upstream</T>
      <line x1={48} x2={760} y1={34} y2={34} {...ink} />
      <path d={head.left(42, 34, 7)} fill="none" {...ink} strokeLinecap="round" />

      {WHIP.map((w) => {
        const h = r2(-w.pct * k);
        const car = w.pct === -4;
        return (
          <g key={w.cx}>
            <w.Glyph cx={w.cx} />
            <T x={w.cx} y={125} anchor="middle" fill={INK}>{w.name[0]}</T>
            <T x={w.cx} y={140} anchor="middle" fill={INK}>{w.name[1]}</T>
            <rect x={w.cx - 28} y={zero} width={56} height={h} fill={car ? SIGNAL : PAPER3} stroke={car ? SIGNAL : INK} strokeWidth={LINE.outline} />
            <T x={w.cx} y={r2(zero + h + 18)} anchor="middle" weight={600} fill={car ? SIGNAL : INK} size={13.5}>{`−${-w.pct}%`}</T>
          </g>
        );
      })}

      <line x1={56} x2={760} y1={zero} y2={zero} {...ink} />
      <T x={52} y={zero + 4} anchor="end" fill={INK}>0%</T>
      <YName x={24} y={232}>Change from last year</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Roles and Conflicting Incentives in the Buying Center: five roles around
   one vendor selection, each with the criterion it judges by. The technical
   evaluators can veto. The internal champion is the vendor's ally inside.
   -------------------------------------------------------------------------- */

function Trio({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <Person cx={cx - 22} cy={cy - 5} s={0.78} />
      <Person cx={cx + 22} cy={cy - 5} s={0.78} />
      <Person cx={cx} cy={cy + 2} s={0.82} />
    </g>
  );
}

function Contract({ x, y }: { x: number; y: number }) {
  const w = 76;
  const h = 96;
  return (
    <g>
      <path d={`M${x} ${y}H${x + w - 14}L${x + w} ${y + 14}V${y + h}H${x}Z`} fill={PAPER} {...ink} />
      <path d={`M${x + w - 14} ${y}V${y + 14}H${x + w}`} fill="none" {...ink} />
      {[20, 30, 40, 50, 60].map((d, i) => (
        <line key={d} x1={x + 10} x2={x + (i === 0 ? 44 : 64)} y1={y + d} y2={y + d} stroke={INK3} strokeWidth={LINE.hair} />
      ))}
      <line x1={x + 10} x2={x + 52} y1={y + 82} y2={y + 82} stroke={INK} strokeWidth={LINE.outline} />
      <path d={`M${x + 12} ${y + 78}Q${x + 20} ${y + 66} ${x + 26} ${y + 76}T${x + 40} ${y + 74}`} fill="none" stroke={INK} strokeWidth={1} />
    </g>
  );
}

export function BuyingCenter() {
  const cx0 = 362;
  const cy0 = 138;
  return (
    <Frame
      width={800}
      height={352}
      label="Five roles in a buying center surround one vendor selection. End users judge ease of use, reliability and workflow speed. Technical evaluators hold veto power and judge security, certifications and integration. The economic buyer judges business outcomes and payback period. The procurement gatekeeper seeks unit-price cuts and standard contract terms. The internal champion argues for the vendor when its rep is absent."
    >
      {/* links */}
      <line x1={400} x2={400} y1={88} y2={cy0} {...ink} />
      <line x1={174} x2={cx0} y1={100} y2={cy0 + 26} {...ink} />
      <line x1={174} x2={cx0} y1={252} y2={cy0 + 74} stroke={INK} strokeWidth={LINE.bold} />
      <line x1={630} x2={cx0 + 76} y1={100} y2={cy0 + 26} {...ink} />
      <line x1={630} x2={cx0 + 76} y1={252} y2={cy0 + 74} stroke={SIGNAL} strokeWidth={LINE.bold} />

      <Contract x={cx0} y={cy0} />
      <T x={400} y={cy0 + 118} anchor="middle" weight={600} fill={INK} size={13}>Vendor selection</T>

      {/* economic buyer */}
      <Person cx={400} cy={58} />
      <T x={430} y={54} weight={600} fill={INK} size={13}>Economic buyer</T>
      <T x={430} y={71} fill={INK}>Business outcomes, payback period</T>

      {/* end users */}
      <Trio cx={130} cy={98} />
      <T x={130} y={144} anchor="middle" weight={600} fill={INK} size={13}>End users</T>
      <T x={130} y={161} anchor="middle" fill={INK}>Ease of use, reliability,</T>
      <T x={130} y={176} anchor="middle" fill={INK}>workflow speed</T>

      {/* technical evaluators */}
      <Trio cx={130} cy={250} />
      <T x={130} y={296} anchor="middle" weight={600} fill={INK} size={13}>Technical evaluators</T>
      <T x={130} y={313} anchor="middle" weight={600} fill={INK}>Hold veto power</T>
      <T x={130} y={328} anchor="middle" fill={INK}>Security, certifications, integration</T>

      {/* procurement */}
      <Person cx={670} cy={98} />
      <T x={670} y={144} anchor="middle" weight={600} fill={INK} size={13}>Procurement gatekeeper</T>
      <T x={670} y={161} anchor="middle" fill={INK}>Unit-price cuts,</T>
      <T x={670} y={176} anchor="middle" fill={INK}>standard contract terms</T>

      {/* champion */}
      <Person cx={670} cy={250} />
      <T x={670} y={296} anchor="middle" weight={600} fill={SIGNAL} size={13}>Internal champion</T>
      <T x={670} y={313} anchor="middle" fill={INK}>Argues for the vendor</T>
      <T x={670} y={328} anchor="middle" fill={INK}>when its rep is absent</T>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Quantifying Total Cost of Ownership (TCO) and Client ROI. Two compressors.
   Vendor A, a budget import, costs $40k and $42k a year to run. Vendor B
   costs $50k (25% more) and $26k a year. B costs more at purchase, draws
   level within the first year, and after five years its TCO ($180k) is
   28% below A's ($250k).
   -------------------------------------------------------------------------- */

const TCO_ROWS: { name: string; a: number; b: number; once?: boolean }[] = [
  { name: "Purchase price", a: 40, b: 50, once: true },
  { name: "Energy", a: 20, b: 15 },
  { name: "Maintenance", a: 8, b: 5 },
  { name: "Scrap", a: 5, b: 2 },
  { name: "Downtime", a: 9, b: 4 },
];

const kfmt = (v: number) => `$${Number.isInteger(v) ? v : v.toFixed(1)}k`;

const yearsText = (t: number) => (t === 0 ? "At purchase" : t < 1 ? `After ${t * 12} months` : t === 1 ? "After 1 year" : `After ${t} years`);

function TcoBar({ x, side, years, color, soft }: { x: number; side: "a" | "b"; years: number; color: string; soft: string }) {
  const BASE = 330;
  const W = 80;
  const s = 1;
  const left = side === "a";
  const segs: { name: string; v: number; y0: number; y1: number }[] = [];
  let acc = 0;
  for (const r of TCO_ROWS) {
    const v = r.once ? r[side] : r[side] * years;
    segs.push({ name: r.name, v, y0: r2(BASE - acc * s), y1: r2(BASE - (acc + v) * s) });
    acc += v;
  }
  // Each label sits beside its segment, nudged upward until it clears the one below.
  let prev = Infinity;
  const labels = segs
    .filter((g) => g.v > 0)
    .map((g) => {
      const want = (g.y0 + g.y1) / 2;
      const y = Math.min(want, prev - 15);
      prev = y;
      return { ...g, mid: r2(want), y: r2(y) };
    });
  const lx = left ? x - 12 : x + W + 12;
  return (
    <g>
      {segs.map((g, i) =>
        g.v > 0 ? (
          <rect key={g.name} x={x} y={g.y1} width={W} height={r2(g.y0 - g.y1)} fill={i === 0 ? color : soft} stroke={color} strokeWidth={LINE.outline} />
        ) : null,
      )}
      {labels.map((g) => (
        <g key={g.name}>
          <line x1={left ? lx + 3 : lx - 3} x2={left ? x : x + W} y1={g.y} y2={g.mid} stroke={INK3} strokeWidth={LINE.hair} />
          <T x={lx} y={r2(g.y + 4.5)} anchor={left ? "end" : "start"} fill={INK}>
            <tspan fontWeight={g.name === "Purchase price" ? 600 : 400}>{g.name}</tspan>
            {` ${kfmt(g.v)}`}
          </T>
        </g>
      ))}
      <T x={x + W / 2} y={r2(BASE - acc * s - 10)} anchor="middle" weight={600} fill={INK} size={13}>{kfmt(acc)}</T>
    </g>
  );
}

export function TcoLab() {
  const [years, setYears] = useState(5);
  const tot = (side: "a" | "b") => TCO_ROWS.reduce((s, r) => s + (r.once ? r[side] : r[side] * years), 0);
  const A = tot("a");
  const B = tot("b");
  const diff = Math.round((Math.abs(B - A) / A) * 100);
  const cheaper = B < A;
  const share = (side: "a" | "b", total: number) => Math.round((TCO_ROWS[0][side] / total) * 100);
  const AX = 140;
  const BX = 320;

  return (
    <div>
      <Frame
        width={540}
        height={398}
        label={`Total cost of ownership of two compressors, ${yearsText(years).toLowerCase()}. Vendor A, a budget import with a $40k purchase price, totals ${kfmt(A)}. Vendor B, priced 25% above A at $50k, totals ${kfmt(B)}, so Vendor B costs ${diff}% ${cheaper ? "less" : "more"} than A. Each bar stacks purchase price, energy, maintenance, scrap and downtime.`}
      >
        <T x={270} y={24} anchor="middle" weight={600} fill={cheaper ? SIGNAL : INK} size={14}>
          {`${yearsText(years)}, Vendor B costs ${diff}% ${cheaper ? "less" : "more"} than A`}
        </T>
        <TcoBar x={AX} side="a" years={years} color={COUNTER} soft={COUNTER_SOFT} />
        <TcoBar x={BX} side="b" years={years} color={SIGNAL} soft={SIGNAL_SOFT} />
        <line x1={AX - 20} x2={BX + 100} y1={330} y2={330} {...ink} />
        <T x={AX + 40} y={350} anchor="middle" weight={600} fill={COUNTER} size={13}>Vendor A</T>
        <T x={AX + 40} y={366} anchor="middle" fill={INK}>Budget import</T>
        <T x={AX + 40} y={383} anchor="middle">{`Purchase price ${share("a", A)}% of TCO`}</T>
        <T x={BX + 40} y={350} anchor="middle" weight={600} fill={SIGNAL} size={13}>Vendor B</T>
        <T x={BX + 40} y={366} anchor="middle" fill={INK}>Priced 25% above A</T>
        <T x={BX + 40} y={383} anchor="middle">{`Purchase price ${share("b", B)}% of TCO`}</T>
      </Frame>
      <Slider
        label="Years in service"
        value={years}
        min={0}
        max={5}
        step={0.5}
        onChange={setYears}
        formatValue={(v) => (v > 0 && v < 1 ? `${v * 12} months` : v === 1 ? "1 year" : `${v} years`)}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Transactional Selling Versus Key Account Management (KAM): a two-by-two
   of strategic potential against buying complexity. Standardized accounts
   go to self-serve or inside sales, complex ones to field consultative
   sales, and the small high-potential, high-complexity tier to a dedicated
   key account team.
   -------------------------------------------------------------------------- */

function Laptop({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g {...ink}>
      <rect x={cx - 27} y={cy - 32} width={54} height={36} rx={2} fill={PAPER} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={cx - 20 + i * 14} y={cy - 26} width={11} height={11} fill={PAPER3} strokeWidth={0.9} />
      ))}
      <rect x={cx + 2} y={cy - 9} width={17} height={7} fill={INK} stroke="none" />
      <path d={`M${cx - 35} ${cy + 11}L${cx - 29} ${cy + 4}H${cx + 29}L${cx + 35} ${cy + 11}Z`} fill={PAPER3} />
    </g>
  );
}

function Headset({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <Person cx={cx} cy={cy} />
      <g stroke={INK} strokeWidth={LINE.outline} fill="none" strokeLinecap="round">
        <path d={`M${cx - 12} ${cy - 13}A12 12 0 0 1 ${cx + 12} ${cy - 13}`} />
        <path d={`M${cx + 12} ${cy - 9}Q${cx + 11} ${cy - 2} ${cx + 4} ${cy - 2}`} />
      </g>
      <rect x={cx - 15} y={cy - 18} width={5} height={9} fill={INK} />
      <rect x={cx + 10} y={cy - 18} width={5} height={9} fill={INK} />
    </g>
  );
}

function FieldRep({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <Person cx={cx - 10} cy={cy} />
      <g {...ink}>
        <path d={`M${cx + 18} ${cy + 9}V${cy + 5}H${cx + 26}V${cy + 9}`} fill="none" />
        <rect x={cx + 12} y={cy + 9} width={20} height={17} fill={PAPER3} />
      </g>
    </g>
  );
}

function KeyTeam({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      {[-51, -17, 17, 51].map((d) => (
        <Person key={d} cx={cx + d} cy={cy} s={0.84} />
      ))}
    </g>
  );
}

export function AccountMatrix() {
  const x0 = 66;
  const x1 = 526;
  const y0 = 14;
  const y1 = 374;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const qx = [(x0 + mx) / 2, (mx + x1) / 2];
  const qy = [(y0 + my) / 2, (my + y1) / 2];
  const label = (x: number, y: number, t: string) => (
    <T x={x} y={y + 46} anchor="middle" weight={600} fill={INK} size={13.5}>{t}</T>
  );
  return (
    <Frame
      width={540}
      height={404}
      label="A two-by-two account segmentation matrix. Strategic potential runs up the vertical axis and buying complexity across the horizontal axis. Low complexity and low potential accounts use digital self-serve. Low complexity and high potential accounts use inside sales. High complexity and low potential accounts use field consultative sales. High complexity and high potential accounts get a dedicated key account team."
    >
      <rect x={mx} y={y0} width={x1 - mx} height={my - y0} fill={SIGNAL_SOFT} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" {...ink} />
      <line x1={mx} x2={mx} y1={y0} y2={y1} stroke={RULE2} strokeWidth={LINE.outline} />
      <line x1={x0} x2={x1} y1={my} y2={my} stroke={RULE2} strokeWidth={LINE.outline} />

      <Headset cx={qx[0]} cy={qy[0] - 8} />
      {label(qx[0], qy[0], "Inside sales")}
      <KeyTeam cx={qx[1]} cy={qy[0] - 8} />
      <T x={qx[1]} y={qy[0] + 46} anchor="middle" weight={600} fill={SIGNAL} size={13.5}>Key Account team</T>
      <Laptop cx={qx[0]} cy={qy[1] + 2} />
      {label(qx[0], qy[1], "Digital self-serve")}
      <FieldRep cx={qx[1]} cy={qy[1] - 8} />
      {label(qx[1], qy[1], "Field consultative sales")}

      <T x={x0} y={y1 + 20} fill={INK}>Low</T>
      <T x={mx} y={y1 + 20} anchor="middle" weight={600} fill={INK}>Buying complexity</T>
      <T x={x1} y={y1 + 20} anchor="end" fill={INK}>High</T>
      <T x={x0 - 8} y={y1} anchor="end" fill={INK}>Low</T>
      <T x={x0 - 8} y={y0 + 10} anchor="end" fill={INK}>High</T>
      <YName x={30} y={my}>Strategic potential</YName>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   How Enterprise AI Procurement Agents Filter the Vendor Shortlist. Stage 1:
   an AI procurement agent reads twenty supplier proposals against four
   machine-checkable criteria and passes three. Stage 2: human executives
   judge the three finalists on trust and strategic fit.
   -------------------------------------------------------------------------- */

function Proposal({ x, y, dim = false }: { x: number; y: number; dim?: boolean }) {
  const line = dim ? RULE2 : INK3;
  return (
    <g>
      <rect x={x} y={y} width={34} height={22} rx={1.5} fill={dim ? PAPER3 : PAPER} stroke={dim ? INK3 : INK} strokeWidth={1.1} />
      <line x1={x + 5} x2={x + 20} y1={y + 7} y2={y + 7} stroke={dim ? INK3 : INK} strokeWidth={1.6} />
      <line x1={x + 5} x2={x + 29} y1={y + 12.5} y2={y + 12.5} stroke={line} strokeWidth={LINE.hair} />
      <line x1={x + 5} x2={x + 25} y1={y + 17} y2={y + 17} stroke={line} strokeWidth={LINE.hair} />
    </g>
  );
}

function Check({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <rect x={x} y={y - 6} width={12} height={12} fill={PAPER} stroke={INK} strokeWidth={1.1} />
      <path d={`M${x + 2.5} ${y}L${x + 5.2} ${y + 3}L${x + 10} ${y - 3.5}`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function ShortlistFunnel() {
  const grid: { x: number; y: number }[] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) grid.push({ x: 30 + c * 40, y: 50 + r * 28 });
  const criteria = ["Compliance certifications", "API documentation", "Transparent pricing", "Verified peer reviews"];
  const mid = 117;
  return (
    <Frame
      width={800}
      height={256}
      label="A two-stage procurement funnel. In Stage 1, algorithmic screening, an AI procurement agent reads 20 supplier proposals and checks compliance certifications, API documentation, transparent pricing and verified peer reviews. It filters out 17 and passes 3 finalists. In Stage 2, a human committee of three executives judges the finalists on trust and strategic fit."
    >
      <T x={30} y={24} weight={600} fill={INK} size={13.5}>Stage 1: Algorithmic screening</T>
      <T x={552} y={24} weight={600} fill={INK} size={13.5}>Stage 2: Human committee</T>
      <line x1={528} x2={528} y1={10} y2={246} stroke={RULE} strokeWidth={LINE.outline} />

      {/* twenty proposals */}
      {grid.map((g, i) => (
        <Proposal key={i} x={g.x} y={g.y} />
      ))}
      <T x={107} y={208} anchor="middle" fill={INK}>20 suppliers</T>
      <line x1={194} x2={216} y1={mid} y2={mid} {...ink} />
      <path d={head.right(222, mid, 7)} fill="none" {...ink} strokeLinecap="round" />

      {/* the agent and its checklist */}
      <Agent cx={252} cy={mid} s={1.15} />
      <line x1={278} x2={300} y1={mid} y2={mid} stroke={SIGNAL} strokeWidth={LINE.hair} strokeDasharray="3 3" />
      <rect x={302} y={56} width={200} height={124} fill={PAPER} {...ink} />
      {criteria.map((c, i) => (
        <g key={c}>
          <Check x={314} y={78 + i * 27} color={SIGNAL} />
          <T x={336} y={82 + i * 27} fill={INK}>{c}</T>
        </g>
      ))}

      {/* filtered out */}
      <line x1={252} x2={252} y1={150} y2={194} {...ink} />
      <path d={head.down(252, 200, 7)} fill="none" {...ink} strokeLinecap="round" />
      <Proposal x={226} y={206} dim />
      <Proposal x={231} y={211} dim />
      <Proposal x={236} y={216} dim />
      <T x={282} y={232} fill={INK}>17 filtered out</T>

      {/* to the committee */}
      <line x1={506} x2={552} y1={mid} y2={mid} {...ink} />
      <path d={head.right(558, mid, 7)} fill="none" {...ink} strokeLinecap="round" />

      {[612, 672, 732].map((x) => (
        <Person key={x} cx={x} cy={66} s={0.9} />
      ))}
      {[612, 672, 732].map((x) => (
        <Proposal key={`p${x}`} x={x - 17} y={104} />
      ))}
      <rect x={578} y={127} width={188} height={6} fill={PAPER3} {...ink} />
      <line x1={592} x2={592} y1={133} y2={170} {...ink} />
      <line x1={752} x2={752} y1={133} y2={170} {...ink} />
      <T x={672} y={153} anchor="middle" fill={INK}>3 finalists</T>
      <rect x={604} y={180} width={136} height={62} fill={PAPER} {...ink} />
      <Check x={618} y={196} color={INK} />
      <T x={640} y={200} fill={INK}>Trust</T>
      <Check x={618} y={223} color={INK} />
      <T x={640} y={227} fill={INK}>Strategic fit</T>
    </Frame>
  );
}
