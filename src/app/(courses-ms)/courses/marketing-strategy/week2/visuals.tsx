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
  italic = false,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  weight?: number;
  fill?: string;
  italic?: boolean;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={BODY} fontSize={size} fontWeight={weight} fill={fill} fontStyle={italic ? "italic" : undefined} style={NUM}>
      {children}
    </text>
  );
}

/** Axes with an arrow on each, a name on each, and "Low" and "High" at the ends. */
function LowHighAxes({ x0, x1, y0, y1, xName, yName }: { x0: number; x1: number; y0: number; y1: number; xName: string; yName: string }) {
  return (
    <g>
      <Arrow x1={x0} y1={y1} x2={x1} y2={y1} />
      <Arrow x1={x0} y1={y1} x2={x0} y2={y0} />
      <T x={x0} y={y1 + 18}>Low</T>
      <T x={x1} y={y1 + 18} anchor="end">High</T>
      <T x={r2((x0 + x1) / 2)} y={y1 + 18} anchor="middle" weight={600} fill={INK}>{xName}</T>
      <text transform={`translate(${x0 - 14} ${y1}) rotate(-90)`} fontFamily={BODY} fontSize={11.5} fill={INK3}>Low</text>
      <text transform={`translate(${x0 - 14} ${y0}) rotate(-90)`} textAnchor="end" fontFamily={BODY} fontSize={11.5} fill={INK3}>High</text>
      <text transform={`translate(${x0 - 14} ${r2((y0 + y1) / 2)}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={11.5} fontWeight={600} fill={INK}>{yName}</text>
    </g>
  );
}

/* --------------------------------------------------------------------------
   Economic Sources of Customer Heterogeneity: accounts placed by what they
   pay and what they cost to serve. Two accounts on the same $10,000 fee land
   in different zones.
   -------------------------------------------------------------------------- */

export function AccountMap() {
  const P = { x0: 40, x1: 424, y0: 14, y1: 290 };
  const X = (u: number) => r2(P.x0 + u * (P.x1 - P.x0));
  const Y = (v: number) => r2(P.y1 - v * (P.y1 - P.y0));
  const mx = X(0.5);
  const my = Y(0.5);

  const accounts: [number, number][] = [
    [0.12, 0.86], [0.36, 0.88], [0.42, 0.58], [0.1, 0.55], [0.28, 0.53],
    [0.62, 0.88], [0.9, 0.85], [0.6, 0.56], [0.88, 0.55], [0.72, 0.58],
    [0.1, 0.3], [0.22, 0.4], [0.34, 0.22], [0.16, 0.18], [0.4, 0.36], [0.28, 0.31],
    [0.62, 0.36], [0.76, 0.24], [0.88, 0.38], [0.7, 0.43], [0.92, 0.25],
  ];
  const fee = 0.73;
  const pair = [
    { u: 0.24, note: "Self-service onboarding" },
    { u: 0.78, note: "Weekly custom engineering" },
  ];

  return (
    <Frame
      width={440}
      height={318}
      label="Customer accounts placed by cost to serve and willingness to pay fall into four zones: high-margin core, high-maintenance, bargain and loss-making. Two accounts paying the same $10,000 annual fee sit in different zones: one needs only self-service onboarding, the other weekly custom engineering."
    >
      <rect x={P.x0} y={P.y0} width={r2(mx - P.x0)} height={r2(my - P.y0)} fill={SIGNAL_SOFT} />
      <line x1={mx} y1={P.y0} x2={mx} y2={P.y1} stroke={RULE2} strokeWidth={1} />
      <line x1={P.x0} y1={my} x2={P.x1} y2={my} stroke={RULE2} strokeWidth={1} />

      <T x={X(0.03)} y={Y(0.95)} weight={600} fill={SIGNAL}>High-margin core</T>
      <T x={X(0.97)} y={Y(0.95)} anchor="end" weight={600} fill={INK}>High-maintenance</T>
      <T x={X(0.03)} y={Y(0.04)} weight={600} fill={INK}>Bargain</T>
      <T x={X(0.97)} y={Y(0.04)} anchor="end" weight={600} fill={INK}>Loss-making</T>

      {accounts.map(([u, v], i) => (
        <circle key={i} cx={X(u)} cy={Y(v)} r={3.6} fill={u < 0.5 && v > 0.5 ? SIGNAL : INK3} />
      ))}

      <line x1={P.x0} y1={Y(fee)} x2={P.x1} y2={Y(fee)} stroke={INK} strokeWidth={LINE.hair * 1.5} strokeDasharray="4 3" />
      <T x={X(0.03)} y={Y(fee) - 9} weight={600} fill={INK}>$10,000 annual fee</T>
      {pair.map((p, i) => (
        <g key={p.note}>
          <circle cx={X(p.u)} cy={Y(fee)} r={6.5} fill={i === 0 ? SIGNAL : PAPER} stroke={i === 0 ? SIGNAL : INK} strokeWidth={LINE.bold} />
          <T x={X(p.u)} y={Y(fee) + 22} anchor="middle" fill={INK}>{p.note}</T>
        </g>
      ))}

      <LowHighAxes x0={P.x0} x1={P.x1} y0={P.y0} y1={P.y1} xName="Cost to serve" yName="Willingness to pay" />
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Needs-Based Segmentation Versus Observable Descriptors: segments formed by
   need first, then linked to where each can be reached.
   -------------------------------------------------------------------------- */

export function SegmentBridge() {
  const rows = [
    { name: "Reliability seekers", need: "Pay more for zero downtime", reach: ["Trade journals", "Direct sales visits"] },
    { name: "Budget buyers", need: "Want the lowest price that works", reach: ["Price comparison sites", "Big-box stores"] },
    { name: "Status seekers", need: "Want a visible premium brand", reach: ["Lifestyle magazines", "Flagship stores"] },
  ];
  const L = { x: 2, w: 236 };
  const R = { x: 358, w: 198 };
  const top = 58;
  const h = 58;
  const pitch = 72;
  return (
    <Frame
      width={558}
      height={top + 2 * pitch + h + 4}
      label="A two-step segmentation bridge. Step 1 groups buyers by need: reliability seekers pay more for zero downtime, budget buyers want the lowest price that works, and status seekers want a visible premium brand. Step 2 links each segment to where it can be reached: trade journals and direct sales visits, price comparison sites and big-box stores, lifestyle magazines and flagship stores."
    >
      <T x={L.x} y={18} size={13} weight={600} fill={SIGNAL}>Step 1: group by needs</T>
      <T x={L.x} y={36}>Why they buy</T>
      <T x={R.x} y={18} size={13} weight={600} fill={INK}>Step 2: link to descriptors</T>
      <T x={R.x} y={36}>Where to reach them</T>

      {rows.map((row, i) => {
        const y = top + i * pitch;
        const mid = y + h / 2;
        return (
          <g key={row.name}>
            <rect x={L.x} y={y} width={L.w} height={h} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
            <T x={L.x + 12} y={y + 24} size={13} weight={600} fill={SIGNAL}>{row.name}</T>
            <T x={L.x + 12} y={y + 43} size={12} fill={INK}>{row.need}</T>
            <Arrow x1={L.x + L.w + 10} y1={mid} x2={R.x - 10} y2={mid} />
            <rect x={R.x} y={y} width={R.w} height={h} fill={PAPER} {...ink} />
            {row.reach.map((r, k) => (
              <T key={r} x={R.x + 12} y={y + 24 + k * 19} size={12} fill={INK}>{r}</T>
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Evaluating Segment Attractiveness and Competitive Fit: the nine-cell
   portfolio matrix with two candidate segments sized by volume.
   -------------------------------------------------------------------------- */

export function SegmentMatrix() {
  const x0 = 76;
  const y0 = 10;
  const cw = 118;
  const ch = 96;
  const levels = ["Low", "Medium", "High"];
  // cell (col = strength 0..2, row = attractiveness 0..2 from bottom)
  const kind = (c: number, r: number) => (c + r >= 3 ? "invest" : c + r === 2 ? "selective" : "harvest");
  const fill = { invest: SIGNAL_SOFT, selective: PAPER3, harvest: PAPER } as const;
  const word = { invest: "Invest", selective: "Selective", harvest: "Harvest" } as const;
  const cx = (c: number) => x0 + c * cw;
  const cy = (r: number) => y0 + (2 - r) * ch;
  const yEnd = y0 + 3 * ch;
  const xEnd = x0 + 3 * cw;

  return (
    <Frame
      width={440}
      height={yEnd + 50}
      label="A nine-cell matrix of segment attractiveness against the firm's competitive strength. The three top-right cells say invest, the diagonal says selective, and the three bottom-left cells say harvest. The largest segment sits in a high-attractiveness cell where the firm's strength is low, so it is only a selective target. A smaller niche segment of medium attractiveness, where the firm is strong, sits in an invest cell."
    >
      {[0, 1, 2].map((c) =>
        [0, 1, 2].map((r) => {
          const k = kind(c, r);
          return (
            <g key={`${c}${r}`}>
              <rect x={cx(c)} y={cy(r)} width={cw} height={ch} fill={fill[k]} stroke={INK} strokeWidth={1} />
              <T x={cx(c) + 9} y={cy(r) + 18} weight={600} fill={k === "invest" ? SIGNAL : INK3}>{word[k]}</T>
            </g>
          );
        }),
      )}

      {/* The largest segment: highly attractive, but rivals hold the strength. */}
      <circle cx={cx(0) + cw / 2} cy={cy(2) + 56} r={33} fill={COUNTER_SOFT} stroke={COUNTER} strokeWidth={LINE.outline} />
      <T x={cx(0) + cw / 2} y={cy(2) + 53} anchor="middle" weight={600} fill={COUNTER}>Largest</T>
      <T x={cx(0) + cw / 2} y={cy(2) + 68} anchor="middle" weight={600} fill={COUNTER}>segment</T>

      {/* A smaller segment that matches what the firm does best. */}
      <circle cx={cx(2) + 36} cy={cy(1) + 58} r={15} fill={SIGNAL} />
      <T x={cx(2) + 58} y={cy(1) + 54} weight={600} fill={SIGNAL}>Niche</T>
      <T x={cx(2) + 58} y={cy(1) + 69} weight={600} fill={SIGNAL}>segment</T>

      {levels.map((l, i) => (
        <g key={l}>
          <T x={cx(i) + cw / 2} y={yEnd + 17} anchor="middle">{l}</T>
          <T x={x0 - 8} y={cy(i) + ch / 2 + 4} anchor="end">{l}</T>
        </g>
      ))}
      <T x={r2((x0 + xEnd) / 2)} y={yEnd + 38} anchor="middle" weight={600} fill={INK}>Firm competitive strength</T>
      <text transform={`translate(14 ${r2((y0 + yEnd) / 2)}) rotate(-90)`} textAnchor="middle" fontFamily={BODY} fontSize={11.5} fontWeight={600} fill={INK}>
        Segment attractiveness
      </text>
    </Frame>
  );
}

/* --------------------------------------------------------------------------
   Perceptual Maps and the Price-Benefit Productivity Frontier: the frontier
   caps benefit at each price. Students set the brand's price and benefit, and
   the brand cannot rise above what current technology allows.
   -------------------------------------------------------------------------- */

const F = { x0: 44, x1: 452, y0: 14, y1: 300 };
const fx = (u: number) => r2(F.x0 + u * (F.x1 - F.x0));
const fy = (v: number) => r2(F.y1 - v * (F.y1 - F.y0));
/** Highest perceived benefit reachable at price u, both on a 0 to 1 scale. */
const frontier = (u: number) => 0.08 + 0.86 * Math.sqrt(Math.max(0, (u - 0.05) / 0.95));

export function FrontierLab() {
  const [price, setPrice] = useState(62);
  const [want, setWant] = useState(45);
  const u = price / 100;
  const cap = frontier(u);
  const v = Math.min(want / 100, cap);
  const gap = cap - v;
  const onFrontier = gap < 0.025;

  const curve = Array.from({ length: 61 }, (_, i) => {
    const uu = 0.05 + (i / 60) * 0.95;
    return `${fx(uu)} ${fy(frontier(uu))}`;
  });
  const line = `M${curve.join("L")}`;
  const area = `${line}L${fx(1)} ${fy(0)}L${fx(0.05)} ${fy(0)}Z`;

  const leader = { u: 0.2, v: frontier(0.2) };
  const diff = { u: 0.88, v: frontier(0.88) };
  const X = fx(u);
  const Y = fy(v);
  const state = onFrontier ? "On the frontier" : "Behind the frontier";

  /* Labels go to the first candidate spot that is clear of the curve, the
     fixed labels, the dots and the plot edges. */
  type Box = { l: number; r: number; t: number; b: number };
  type Spot = { x: number; y: number; a: "start" | "end" | "middle" };
  const textBox = (sp: Spot, text: string): Box => {
    const w = text.length * 6.9;
    const l = sp.a === "start" ? sp.x : sp.a === "end" ? sp.x - w : sp.x - w / 2;
    return { l, r: l + w, t: sp.y - 10, b: sp.y + 3 };
  };
  const hits = (a: Box, b: Box) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  const dot = (x: number, y: number, rr: number): Box => ({ l: x - rr, r: x + rr, t: y - rr, b: y + rr });
  const fixed: Box[] = [
    { l: fx(0.06), r: fx(0.06) + 215, t: fy(0.93) - 11, b: fy(0.93) + 20 },
    textBox({ x: fx(leader.u) - 10, y: fy(leader.v) - 10, a: "end" }, "Cost leader"),
    textBox({ x: fx(diff.u) - 10, y: fy(diff.v) - 10, a: "end" }, "Differentiator"),
    dot(fx(leader.u), fy(leader.v), 8),
    dot(fx(diff.u), fy(diff.v), 8),
    dot(X, Y, 11),
    ...(onFrontier ? [] : [{ l: X - 3, r: X + 3, t: fy(cap), b: Y }]),
  ];
  const clear = (bx: Box, extra: Box[] = []) => {
    if (bx.l < F.x0 + 6 || bx.r > 478 || bx.t < F.y0 || bx.b > F.y1 - 6) return false;
    for (let x = bx.l; x <= bx.r; x += 3) {
      const cy = fy(frontier((x - F.x0) / (F.x1 - F.x0)));
      if (cy > bx.t - 3 && cy < bx.b + 3) return false;
    }
    return ![...fixed, ...extra].some((o) => hits(bx, o));
  };
  const place = (spots: Spot[], text: string, extra: Box[] = []) => spots.find((sp) => clear(textBox(sp, text), extra));

  const stateSpot =
    place(
      [
        { x: X + 14, y: Y + 4, a: "start" },
        { x: X - 14, y: Y + 4, a: "end" },
        ...[24, 36, 48, 60, 72].flatMap((dy): Spot[] => [
          { x: X + 6, y: Y + dy, a: "start" },
          { x: X, y: Y + dy, a: "middle" },
          { x: X - 6, y: Y + dy, a: "end" },
        ]),
      ],
      state,
    ) ?? { x: X + 14, y: Y + 4, a: "start" };
  const midGap = r2((fy(cap) + Y) / 2) + 4;
  const gapSpot =
    !onFrontier && gap > 0.1
      ? place(
          [
            { x: X + 10, y: midGap, a: "start" },
            { x: X - 10, y: midGap, a: "end" },
          ],
          "Benefit gap",
          [textBox(stateSpot, state)],
        )
      : undefined;

  return (
    <div>
      <Frame
        width={480}
        height={334}
        label={`A perceptual map of price against perceived benefit. A concave productivity frontier marks the most benefit achievable at each price, with a cost leader at the low end and a differentiator at the high end. The brand ${onFrontier ? "sits on the frontier" : "sits behind the frontier, offering less benefit than is achievable at its price"}.`}
      >
        <path d={area} fill={PAPER3} />
        <path d={line} fill="none" stroke={INK} strokeWidth={LINE.bold} />
        <T x={fx(0.06)} y={fy(0.93)} weight={600} fill={INK}>Productivity frontier</T>
        <T x={fx(0.06)} y={fy(0.93) + 16}>Most benefit achievable at each price</T>

        <circle cx={fx(leader.u)} cy={fy(leader.v)} r={6} fill={INK} />
        <T x={fx(leader.u) - 10} y={fy(leader.v) - 10} anchor="end" weight={600} fill={INK}>Cost leader</T>
        <circle cx={fx(diff.u)} cy={fy(diff.v)} r={6} fill={INK} />
        <T x={fx(diff.u) - 10} y={fy(diff.v) - 10} anchor="end" weight={600} fill={INK}>Differentiator</T>

        {!onFrontier ? (
          <g>
            <line x1={fx(u)} y1={fy(cap) + 3} x2={fx(u)} y2={fy(v) - 9} stroke={SIGNAL} strokeWidth={LINE.outline} strokeDasharray="3 3" />
            <path d={`M${fx(u) - 4} ${fy(cap)}H${fx(u) + 4}`} stroke={SIGNAL} strokeWidth={LINE.outline} />
          </g>
        ) : null}
        <circle cx={fx(u)} cy={fy(v)} r={8} fill={SIGNAL} stroke={PAPER} strokeWidth={1.5} />
        <T x={stateSpot.x} y={stateSpot.y} anchor={stateSpot.a} weight={600} fill={SIGNAL}>{state}</T>
        {gapSpot ? <T x={gapSpot.x} y={gapSpot.y} anchor={gapSpot.a} fill={SIGNAL}>Benefit gap</T> : null}

        <LowHighAxes x0={F.x0} x1={F.x1} y0={F.y0} y1={F.y1} xName="Price" yName="Perceived benefit" />
      </Frame>
      <Slider label="Price" value={price} min={10} max={95} onChange={setPrice} showValue={false} labelWidth="8.5rem" />
      <Slider label="Perceived benefit" value={Math.round(v * 100)} min={10} max={100} onChange={setWant} showValue={false} labelWidth="8.5rem" />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Human Associative Positioning Versus AI Shortlist Construction: a person
   recalls a brand through its web of associations, while an assistant reads a
   prompt, retrieves sources and filters listings on verifiable attributes.
   -------------------------------------------------------------------------- */

export function TwoEvaluators() {
  const hub = { x: 196, y: 186 };
  const links = [
    { x: 78, y: 122, text: "Rainy-day ad story" },
    { x: 314, y: 122, text: "Bright box design" },
    { x: 78, y: 250, text: "Friend's praise" },
    { x: 314, y: 250, text: "First-ride thrill" },
  ];
  const chipW = 132;
  const sources = ["Expert reviews", "Catalog specs", "Category taxonomy"];

  return (
    <Frame
      width={800}
      height={290}
      label="Two evaluators side by side. A human buyer recalls the brand Northline through associations: a rainy-day ad story, a bright box design, a friend's praise and a first-ride thrill. An AI assistant reads the prompt for the best lightweight commuter e-bike under $2,000 for rainy climates, retrieves expert reviews, catalog specs and category taxonomy, then shortlists a listing with 18 kg weight, IPX6 rating, 70 km range and 3-year warranty, and filters out a listing that offers only the slogan Ride the Future."
    >
      {/* Human buyer */}
      <Person cx={26} cy={44} s={1} />
      <T x={60} y={40} size={13} weight={600} fill={INK}>Recalls through associations</T>
      <T x={60} y={57}>Stored from ads, packaging, friends and use</T>
      {links.map((l) => (
        <line key={l.text} x1={hub.x} y1={hub.y} x2={l.x} y2={l.y} stroke={INK} strokeWidth={1} />
      ))}
      {links.map((l) => (
        <g key={`${l.text}-chip`}>
          <rect x={l.x - chipW / 2} y={l.y - 14} width={chipW} height={28} rx={14} fill={PAPER} stroke={INK} strokeWidth={1} />
          <T x={l.x} y={l.y + 4} anchor="middle" fill={INK}>{l.text}</T>
        </g>
      ))}
      <circle cx={hub.x} cy={hub.y} r={36} fill={PAPER3} {...ink} />
      <T x={hub.x} y={hub.y + 5} anchor="middle" size={13} weight={600} fill={INK}>Northline</T>

      <line x1={400} y1={8} x2={400} y2={282} stroke={RULE2} strokeWidth={1} />

      {/* AI assistant */}
      <Agent cx={446} cy={64} s={1} />
      <rect x={484} y={34} width={316} height={58} rx={8} fill={PAPER} {...ink} />
      <path d="M484 56L474 62L484 68" fill={PAPER} {...ink} />
      <line x1={484} y1={57} x2={484} y2={67} stroke={PAPER} strokeWidth={2} />
      <T x={498} y={58} size={12} fill={INK}>&ldquo;Best lightweight commuter e-bike</T>
      <T x={498} y={76} size={12} fill={INK}>under $2,000 for rainy climates&rdquo;</T>

      <T x={424} y={124} weight={600} fill={INK}>Retrieves from</T>
      {sources.map((s, i) => (
        <g key={s}>
          <rect x={424 + i * 126} y={134} width={120} height={26} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={1} />
          <T x={484 + i * 126} y={151} anchor="middle" fill={SIGNAL}>{s}</T>
        </g>
      ))}

      <T x={424} y={192} weight={600} fill={INK}>Filters listings</T>
      <rect x={424} y={202} width={376} height={34} fill={SIGNAL_SOFT} stroke={SIGNAL} strokeWidth={LINE.outline} />
      <T x={436} y={224} size={12} fill={INK}>18 kg, IPX6, 70 km range, 3-year warranty</T>
      <T x={788} y={224} anchor="end" size={12} weight={600} fill={SIGNAL}>Shortlisted</T>
      <rect x={424} y={244} width={376} height={34} fill={PAPER} stroke={RULE2} strokeWidth={LINE.outline} />
      <T x={436} y={266} size={12} italic fill={INK3}>&ldquo;Ride the Future&rdquo;</T>
      <T x={788} y={266} anchor="end" size={12} weight={600} fill={INK3}>Filtered out</T>
    </Frame>
  );
}
