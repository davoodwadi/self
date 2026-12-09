"use client";

import React, { useState } from "react";
import {
  Frame,
  Plate,
  INK,
  INK3,
  RULE,
  RULE2,
  PAPER,
  PAPER3,
  LABEL,
  SERIF,
  r2,
  headAlong,
} from "@/app/(courses-mra)/courses/marketing-research-analytics/_visuals/kit";
import { Choice } from "./Plates";
import { Legend } from "./Bars";
import { PILOT } from "./pilotData";

/*
 * Plates for "Training decision models for simulating human respondents"
 * (Wadi and Ma, Marketing Science, under review). Every number comes from the
 * manuscript (Table 2, Figure 2, Web Appendix D and E) or from its replication
 * package (exp2/results, for Figure 4).
 */

type Scale = "0.8B" | "4B" | "9B";
const SCALES: { id: Scale; label: string }[] = [
  { id: "0.8B", label: "KEV-0.8B" },
  { id: "4B", label: "KEV-4B" },
  { id: "9B", label: "KEV-9B" },
];

/** Fills for the three sources of a choice distribution, in APA greys. */
const OFF = PAPER3;
const TRAINED = INK3;
const HUMAN = INK;

function T({
  x,
  y,
  children,
  anchor = "start",
  size = 13,
  fill = INK,
  weight,
  family = LABEL,
  italic = false,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  fill?: string;
  weight?: number;
  family?: string;
  italic?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={family}
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      fontStyle={italic ? "italic" : undefined}
    >
      {children}
    </text>
  );
}

/** A label of one or more lines, centered on x, starting at y. */
function Lines({
  x,
  y,
  lines,
  size = 12,
  weight = 400,
}: {
  x: number;
  y: number;
  lines: string[];
  size?: number;
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily={LABEL}
      fontSize={size}
      fontWeight={weight}
      fill={INK}
    >
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : size + 2}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/** A straight arrow from (x1, y1) to (x2, y2). */
function Arrow({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  return (
    <g stroke={INK} strokeWidth={1.4} fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <path d={headAlong(x2, y2, x2 - x1, y2 - y1, 8)} fill={INK} />
    </g>
  );
}

function Box({
  x,
  y,
  w,
  h,
  children,
  thick = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children?: React.ReactNode;
  thick?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={PAPER}
        stroke={INK}
        strokeWidth={thick ? 2 : 1.25}
      />
      {children}
    </g>
  );
}

/* --------------------------------------------------------------------------
   Choice distributions as small multiples (Figure 2).
   -------------------------------------------------------------------------- */

/** A panel title on narrow panels breaks onto two lines so neighbouring titles stay apart. */
type Panel = {
  title: string;
  titleLines?: string[];
  probs: number[];
  fill: string;
};

function DistPanels({
  options,
  panels,
  measure,
  label,
}: {
  options: string[][];
  panels: Panel[];
  measure?: string;
  label: string;
}) {
  const left = 58;
  const pw = options.length === 2 ? 120 : 172;
  const W = left + panels.length * pw + 6;
  const wrapped = panels.some((p) => p.titleLines);
  const top = (wrapped ? 82 : 66) - (measure ? 0 : 18);
  const base = top + 160;
  const py = (v: number) => r2(base - v * (base - top));
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const slot = (pw - 24) / options.length;
  const bw = Math.min(46, slot - 10);
  return (
    <Frame width={W} height={base + 52} label={label}>
      {measure ? (
        <T x={left} y={18}>
          {measure}
        </T>
      ) : null}
      <line
        x1={left}
        x2={left}
        y1={py(1)}
        y2={base}
        stroke={INK}
        strokeWidth={1.25}
      />
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={left - 5}
            x2={left}
            y1={py(t)}
            y2={py(t)}
            stroke={INK}
            strokeWidth={1.25}
          />
          <T x={left - 9} y={r2(py(t) + 4)} anchor="end" size={12}>
            {t.toFixed(2)}
          </T>
        </g>
      ))}
      <text
        transform={`translate(14 ${r2((top + base) / 2)}) rotate(-90)`}
        textAnchor="middle"
        fontFamily={LABEL}
        fontSize={13}
        fill={INK}
      >
        Choice probability
      </text>
      {panels.map((p, pi) => {
        const x0 = left + pi * pw + 12;
        return (
          <g key={p.title}>
            {p.titleLines ? (
              <Lines
                x={r2(x0 + (pw - 24) / 2)}
                y={top - 38}
                lines={p.titleLines}
                size={13}
                weight={700}
              />
            ) : (
              <T
                x={r2(x0 + (pw - 24) / 2)}
                y={top - 22}
                anchor="middle"
                size={13}
                weight={700}
              >
                {p.title}
              </T>
            )}
            <line
              x1={x0 - 6}
              x2={x0 + pw - 18}
              y1={base}
              y2={base}
              stroke={INK}
              strokeWidth={1.25}
            />
            {p.probs.map((v, k) => {
              const cx = x0 + slot * (k + 0.5);
              return (
                <g key={k}>
                  <rect
                    x={r2(cx - bw / 2)}
                    y={py(v)}
                    width={r2(bw)}
                    height={r2(base - py(v))}
                    fill={p.fill}
                    stroke={INK}
                    strokeWidth={1}
                  />
                  <T x={r2(cx)} y={r2(py(v) - 6)} anchor="middle" size={12}>
                    {v.toFixed(2)}
                  </T>
                  <Lines x={r2(cx)} y={base + 17} lines={options[k]} />
                </g>
              );
            })}
          </g>
        );
      })}
    </Frame>
  );
}

/** Slide 3: human split shares against off-the-shelf KEV-9B on the Drones high-entropy task. */

const TASKS = {
  "drones-high": {
    measure: "Drones (training), high-entropy task (n = 84)",
    options: [["Ground", "vehicle"], ["Drone"]],
    off: [0.01, 0.99],
    trained: [0.47, 0.53],
    human: [0.5, 0.5],
  },
  "drones-low": {
    measure: "Drones (training), low-entropy task (n = 81)",
    options: [["Ground", "vehicle"], ["Drone"]],
    off: [0.08, 0.92],
    trained: [0.98, 0.02],
    human: [0.99, 0.01],
  },
  "food-high": {
    measure: "Food labels (held-out test), high-entropy task (n = 945)",
    options: [["Product", "A"], ["Product", "B"], ["Same"]],
    off: [0.14, 0.85, 0.01],
    trained: [0.47, 0.23, 0.31],
    human: [0.56, 0.04, 0.4],
  },
  "food-low": {
    measure: "Food labels (held-out test), low-entropy task (n = 935)",
    options: [["Product", "A"], ["Product", "B"], ["Same"]],
    off: [0.96, 0.04, 0.0],
    trained: [0.74, 0.1, 0.16],
    human: [0.78, 0.03, 0.19],
  },
} as const;
type TaskId = keyof typeof TASKS;

export function CollapsePlate() {
  // Drones training study, Figure 2 of the manuscript: one high-entropy and one low-entropy task.
  const [task, setTask] = useState<"drones-high" | "drones-low">("drones-low");
  const d = TASKS[task];
  const panels: Panel[] = [
    {
      title: "Human respondents",
      titleLines: ["Human", "respondents"],
      probs: [...d.human],
      fill: HUMAN,
    },
    {
      title: "Off-the-shelf decision model",
      titleLines: ["Off-the-shelf", "decision model"],
      probs: [...d.off],
      fill: OFF,
    },
  ];
  const toggle = () =>
    setTask((t) => (t === "drones-high" ? "drones-low" : "drones-high"));
  return (
    <Plate>
      {/* A click anywhere on the chart switches task, so the presenter can toggle without aiming. */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Switch between the high-entropy and low-entropy task"
        className="cursor-pointer"
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            toggle();
          }
        }}
      >
        <DistPanels
          options={d.options.map((o) => [...o])}
          panels={panels}
          label={`Choice probabilities on the ${d.measure}. ${panels
            .map(
              (p) =>
                `${p.title}: ${p.probs.map((v) => v.toFixed(2)).join(", ")}`,
            )
            .join(". ")}.`}
        />
      </div>
      <Choice
        label="Task"
        bare
        value={task}
        onChange={setTask}
        options={[
          { id: "drones-low", label: "Low entropy" },
          { id: "drones-high", label: "High entropy" },
        ]}
      />
    </Plate>
  );
}

/* --------------------------------------------------------------------------
   Choice training, after Figure 1 panel c: each historical record pairs a choice task with
   one respondent's observed choice. The task enters the decision model; the observed choice
   enters the loss; the loss updates the model. Attribute names follow Table 1 of the
   manuscript, and the profile pair is the Electricity task of Figure 1.
   -------------------------------------------------------------------------- */

export function TrainingPlate() {
  const p = [0.62, 0.38];
  const y = [1, 0];
  const rows: [string, string, string][] = [
    ["Local renewables", "Yes", "Yes"],
    ["Renewable share", "30%", "100%"],
    ["Monthly bill", "$110", "$125"],
  ];
  const CX = [146, 210]; // column centres of Choice 1 and Choice 2 on the front record
  const bars = (vals: number[], base: number, fill: string) => (
    <g>
      {vals.map((v, k) => (
        <g key={k}>
          {v > 0 ? (
            <rect
              x={522 + k * 30}
              y={r2(base - v * 60)}
              width={22}
              height={r2(v * 60)}
              fill={fill}
              stroke={INK}
              strokeWidth={1}
            />
          ) : null}
          <T x={533 + k * 30} y={base + 15} anchor="middle" size={12}>
            {k + 1}
          </T>
        </g>
      ))}
      <line
        x1={516}
        x2={580}
        y1={base}
        y2={base}
        stroke={INK}
        strokeWidth={1.25}
      />
    </g>
  );
  return (
    <Plate>
      <Frame
        width={1000}
        height={300}
        label="Choice training. Historical choice data form a stack of records, each pairing a choice task with one respondent's observed choice. The task enters the decision model, which outputs choice probabilities. The respondent's observed choice is a one-hot vector. Cross-entropy compares the two, and the loss updates the decision model's weights, record after record."
      >
        <T x={0} y={22} size={17} weight={700} family={SERIF}>
          (a) Historical choice data
        </T>
        <T x={332} y={22} size={17} weight={700} family={SERIF}>
          (b) Decision model
        </T>
        <T x={640} y={22} size={17} weight={700} family={SERIF}>
          (c) Choice training
        </T>

        {/* A stack of records; the front one is the record in use. */}
        {[16, 8].map((o) => (
          <rect
            key={o}
            x={o}
            y={80 - o}
            width={250}
            height={150}
            fill={PAPER}
            stroke={INK}
            strokeWidth={1}
          />
        ))}
        <rect
          x={0}
          y={80}
          width={250}
          height={150}
          fill={PAPER}
          stroke={INK}
          strokeWidth={1.25}
        />
        <T x={10} y={100} size={13} weight={700}>
          Respondent i
        </T>
        <T x={240} y={100} anchor="end" size={13} fill={INK3}>
          Task t
        </T>
        <T x={CX[0]} y={128} anchor="middle" size={12} weight={600}>
          Choice 1
        </T>
        <T x={CX[1]} y={128} anchor="middle" size={12} weight={600}>
          Choice 2
        </T>
        <line
          x1={10}
          x2={240}
          y1={134}
          y2={134}
          stroke={INK}
          strokeWidth={0.75}
        />
        {rows.map(([attr, a1, a2], i) => (
          <g key={attr}>
            <T x={10} y={152 + i * 20} size={12}>
              {attr}
            </T>
            <T x={CX[0]} y={152 + i * 20} anchor="middle" size={12}>
              {a1}
            </T>
            <T x={CX[1]} y={152 + i * 20} anchor="middle" size={12}>
              {a2}
            </T>
          </g>
        ))}
        {/* The respondent's choice, outlined. */}
        <rect
          x={CX[0] - 32}
          y={112}
          width={64}
          height={90}
          fill="none"
          stroke={INK}
          strokeWidth={2}
        />

        {/* The task goes to the decision model. */}
        <Arrow x1={250} y1={130} x2={330} y2={130} />
        <Sym x={290} y={122} base="c" sub="t" />
        <Box x={332} y={98} w={140} h={64} thick>
          <BoxLabel x={402} y={130} lines={["Decision", "model θ"]} />
        </Box>
        <Arrow x1={472} y1={130} x2={512} y2={130} />
        {bars(p, 160, TRAINED)}
        <Sym x={548} y={104} base="p" sub="t,k" tail="(θ)" size={14} />

        {/* The observed choice goes to the loss. */}
        <polyline
          points={`${CX[0]},202 ${CX[0]},258 498,258`}
          fill="none"
          stroke={INK}
          strokeWidth={1.4}
        />
        <Arrow x1={498} y1={258} x2={512} y2={258} />
        {bars(y, 262, HUMAN)}
        <Sym x={548} y={292} base="y" sub="t,k" size={14} />

        {/* Both enter the cross-entropy, which updates θ. */}
        <path
          d="M 592 98 h 6 v 162 h -6"
          fill="none"
          stroke={INK}
          strokeWidth={1.2}
        />
        <Arrow x1={598} y1={181} x2={638} y2={181} />
        <Box x={640} y={155} w={130} h={52}>
          <BoxLabel x={705} y={181} lines={["Cross-", "entropy"]} />
        </Box>
        <Arrow x1={770} y1={181} x2={800} y2={181} />
        <Box x={802} y={155} w={120} h={52} thick>
          <T x={862} y={186} anchor="middle" size={15}>
            update θ
          </T>
        </Box>
        <polyline
          points="862,155 862,60 402,60 402,86"
          fill="none"
          stroke={INK}
          strokeWidth={1.4}
        />
        <Arrow x1={402} y1={86} x2={402} y2={97} />
      </Frame>
    </Plate>
  );
}

/** Backup: Figure 2, off-the-shelf vs. choice-trained KEV-9B vs. human choice shares. */
export function ChoiceDistPlate() {
  const [task, setTask] = useState<TaskId>("food-high");
  const d = TASKS[task];
  const panels: Panel[] = [
    { title: "Off-the-shelf", probs: [...d.off], fill: OFF },
    { title: "Choice-trained", probs: [...d.trained], fill: TRAINED },
    { title: "Human", probs: [...d.human], fill: HUMAN },
  ];
  return (
    <Plate>
      <DistPanels
        options={d.options.map((o) => [...o])}
        panels={panels}
        measure={d.measure}
        label={`${d.measure}. ${panels
          .map(
            (p) => `${p.title}: ${p.probs.map((v) => v.toFixed(2)).join(", ")}`,
          )
          .join(". ")}.`}
      />
      <Choice
        label="Task"
        value={task}
        onChange={setTask}
        options={[
          { id: "drones-high", label: "Drones, high entropy" },
          { id: "drones-low", label: "Drones, low entropy" },
          { id: "food-high", label: "Food labels, high entropy" },
          { id: "food-low", label: "Food labels, low entropy" },
        ]}
      />
    </Plate>
  );
}

/* --------------------------------------------------------------------------
   Generative LLM versus decision model, on the same choice task (Section 3.1).
   -------------------------------------------------------------------------- */

/** A two-line label inside a box centred on (x, y). */
function BoxLabel({ x, y, lines }: { x: number; y: number; lines: string[] }) {
  return <Lines x={x} y={y - 4} lines={lines} size={15} />;
}

/** A subscripted symbol such as p̂ₜ,ₖ or zₜ,₁, set in the deck's one typeface. */
function Sym({
  x,
  y,
  base,
  sub,
  tail = "",
  anchor = "middle",
  size = 15,
}: {
  x: number;
  y: number;
  base: string;
  sub: string;
  tail?: string;
  anchor?: "start" | "middle" | "end";
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={LABEL}
      fontSize={size}
      fill={INK}
    >
      <tspan fontStyle="italic">{base}</tspan>
      <tspan baselineShift="sub" fontSize={size * 0.7}>
        {sub}
      </tspan>
      {tail}
    </text>
  );
}

/** Two probability bars on a baseline, optionally with sampling-error whiskers. */
function ProbBars({
  base,
  p,
  err = 0,
}: {
  base: number;
  p: number[];
  err?: number;
}) {
  const H = 70;
  return (
    <g>
      {p.map((v, k) => {
        const x = 900 + k * 36;
        const top = r2(base - v * H);
        return (
          <g key={k}>
            <rect
              x={x}
              y={top}
              width={26}
              height={r2(v * H)}
              fill={TRAINED}
              stroke={INK}
              strokeWidth={1}
            />
            {err > 0 ? (
              <g stroke={INK} strokeWidth={1.2}>
                <line
                  x1={x + 13}
                  x2={x + 13}
                  y1={r2(top - err * H)}
                  y2={r2(top + err * H)}
                />
                <line
                  x1={x + 8}
                  x2={x + 18}
                  y1={r2(top - err * H)}
                  y2={r2(top - err * H)}
                />
                <line
                  x1={x + 8}
                  x2={x + 18}
                  y1={r2(top + err * H)}
                  y2={r2(top + err * H)}
                />
              </g>
            ) : null}
            <T x={x + 13} y={base + 16} anchor="middle" size={13}>
              {k + 1}
            </T>
          </g>
        );
      })}
      <line
        x1={894}
        x2={968}
        y1={base}
        y2={base}
        stroke={INK}
        strokeWidth={1.25}
      />
    </g>
  );
}

/**
 * The Electricity task as respondents saw it (Wu 2025): the background screen and bill message from the article,
 * the question from the Qualtrics export, and the profile pair shown in Figure 1 of the manuscript. The wording is
 * taken from the replication package's wu2025/stimulus.py.
 */
function ElectricityTask({
  x,
  y,
  w,
  h,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  const cell = { padding: "1px 0", textAlign: "center" as const };
  return (
    <foreignObject x={x} y={y} width={w} height={h}>
      <div
        style={{
          boxSizing: "border-box",
          height: "100%",
          border: `1.25px solid ${INK}`,
          background: PAPER,
          padding: "8px 10px",
          fontFamily: LABEL,
          fontSize: 11.5,
          lineHeight: 1.3,
          color: INK,
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          Choice task
        </div>
        <div style={{ fontStyle: "italic", color: INK3 }}>Instructions</div>
        <p style={{ margin: "1px 0 4px" }}>
          Electricity is usually generated by a mix of different sources. This
          mix of sources is called an &ldquo;energy mix.&rdquo; Different mixes
          may have different prices. For example, energy mixes with more
          renewables are often more expensive.
        </p>
        <p style={{ margin: "0 0 4px" }}>
          Monthly electricity bills can vary significantly depending on where
          you live and how much electricity you use. Though you may be used to
          different prices, please just compare the two options presented to
          you. Please read each description carefully and select the one you
          most prefer.
        </p>
        <p style={{ margin: "0 0 4px" }}>
          Please carefully review the options detailed below, then please answer
          the questions.
        </p>
        <p style={{ margin: "0 0 6px", fontWeight: 600 }}>
          Which of these choices do you prefer?
        </p>
        <div style={{ fontStyle: "italic", color: INK3 }}>Options</div>
        <table
          style={{ width: "100%", borderCollapse: "collapse", marginTop: 2 }}
        >
          <thead>
            <tr style={{ borderBottom: `1px solid ${INK}` }}>
              <th />
              <th style={{ ...cell, fontWeight: 600 }}>Choice 1</th>
              <th style={{ ...cell, fontWeight: 600 }}>Choice 2</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Locally produced renewables", "Yes", "Yes"],
              ["Percentage of renewables", "30%", "100%"],
              ["Monthly bill", "$110", "$125"],
            ].map(([attr, c1, c2]) => (
              <tr key={attr}>
                <td style={{ padding: "1px 0", textAlign: "left" }}>{attr}</td>
                <td style={cell}>{c1}</td>
                <td style={cell}>{c2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </foreignObject>
  );
}

export function ArchitecturePlate() {
  const YA = 100;
  const YB = 312;
  const X0 = 300; // left edge of both lanes
  const tokens: [string, number][] = [
    ["Choice", 54],
    ["2", 22],
    ["seems", 48],
    ["…", 22],
  ];
  const draws: [string, string][] = [
    ["Draw 1", "Choice 2"],
    ["Draw 2", "Choice 1"],
    ["", ""],
    ["Draw K", "Choice 2"],
  ];
  const lane = (y: number, head: string[]) => (
    <>
      <Box x={X0} y={y - 32} w={100} h={64}>
        <BoxLabel x={X0 + 50} y={y} lines={["LLM", "backbone"]} />
      </Box>
      <Arrow x1={X0 + 100} y1={y} x2={X0 + 120} y2={y} />
      <Box x={X0 + 122} y={y - 32} w={100} h={64} thick>
        <BoxLabel x={X0 + 172} y={y} lines={head} />
      </Box>
    </>
  );
  return (
    <Plate>
      <Frame
        width={1000}
        height={380}
        label="One choice task, two ways to obtain choice probabilities. The task is the Electricity study as respondents saw it: two paragraphs of instructions, the question Which of these choices do you prefer, and two plans described by locally produced renewables, percentage of renewables, and monthly bill. Panel a, generative LLM: the task passes through the LLM backbone and its vocabulary head, text is sampled one token at a time with each token fed back to the backbone, and the whole generation is repeated over K draws, which give an estimate of each option's probability with sampling error. Panel b, decision model: the same task passes through the same backbone to a pointer head that scores each option, and a softmax turns the scores into choice probabilities."
      >
        <ElectricityTask x={0} y={4} w={262} h={372} />
        <g stroke={INK} strokeWidth={1.4} fill="none">
          <line x1={262} y1={(YA + YB) / 2} x2={280} y2={(YA + YB) / 2} />
          <line x1={280} y1={YA} x2={280} y2={YB} />
        </g>
        <Arrow x1={280} y1={YA} x2={X0 - 2} y2={YA} />
        <Arrow x1={280} y1={YB} x2={X0 - 2} y2={YB} />

        {/* (a) Generative LLM */}
        <T x={X0} y={22} size={17} weight={700} family={SERIF}>
          (a) Generative LLM
        </T>
        {lane(YA, ["Vocabulary", "head"])}
        <Arrow x1={X0 + 222} y1={YA} x2={X0 + 240} y2={YA} />
        {
          tokens.reduce<{ x: number; els: React.ReactNode[] }>(
            (acc, [tok, w]) => {
              acc.els.push(
                <g key={tok}>
                  <rect
                    x={acc.x}
                    y={YA - 13}
                    width={w}
                    height={26}
                    fill={PAPER3}
                    stroke={INK}
                    strokeWidth={1}
                  />
                  <T x={acc.x + w / 2} y={YA + 5} anchor="middle" size={14}>
                    {tok}
                  </T>
                </g>,
              );
              acc.x += w + 3;
              return acc;
            },
            { x: X0 + 242, els: [] },
          ).els
        }
        {/* Each sampled token returns to the backbone before the next is drawn. */}
        <polyline
          points={`${X0 + 345},${YA - 13} ${X0 + 345},${YA - 52} ${X0 + 50},${YA - 52} ${X0 + 50},${YA - 44}`}
          fill="none"
          stroke={INK}
          strokeWidth={1.4}
        />
        <Arrow x1={X0 + 50} y1={YA - 44} x2={X0 + 50} y2={YA - 33} />
        <Arrow x1={X0 + 400} y1={YA} x2={X0 + 418} y2={YA} />
        {/* The K draws, grouped so the arrows meet one frame rather than the gap between draws. */}
        <rect
          x={X0 + 420}
          y={YA - 57}
          width={156}
          height={114}
          fill="none"
          stroke={INK}
          strokeWidth={1.25}
        />
        {draws.map(([d, v], i) => {
          const y = YA - 49 + i * 25;
          if (!d)
            return (
              <T key={i} x={X0 + 498} y={y + 16} anchor="middle" size={14}>
                ⋮
              </T>
            );
          return (
            <g key={i}>
              <rect
                x={X0 + 428}
                y={y}
                width={140}
                height={22}
                fill={PAPER}
                stroke={INK}
                strokeWidth={1}
              />
              <T x={X0 + 436} y={y + 16} size={13} fill={INK3}>
                {d}
              </T>
              <T x={X0 + 560} y={y + 16} anchor="end" size={13}>
                {v}
              </T>
            </g>
          );
        })}
        <Arrow x1={X0 + 576} y1={YA} x2={888} y2={YA} />
        <Sym x={931} y={64} base="p̂" sub="t,k" />
        <ProbBars base={YA + 32} p={[0.67, 0.33]} err={0.12} />

        {/* (b) Decision model */}
        <T x={X0} y={236} size={17} weight={700} family={SERIF}>
          (b) Decision model
        </T>
        {lane(YB, ["Pointer", "head"])}
        <Arrow x1={X0 + 222} y1={YB} x2={X0 + 249} y2={YB} />
        {[0, 1].map((k) => (
          <Sym
            key={k}
            x={X0 + 276}
            y={YB - 6 + k * 24}
            base="z"
            sub={`t,${k + 1}`}
            size={14}
          />
        ))}
        {/* The pointer head's scores, one per option, as a column vector. */}
        <g fill="none" stroke={INK} strokeWidth={1.2}>
          <path d={`M ${X0 + 258} ${YB - 26} h -5 v 50 h 5`} />
          <path d={`M ${X0 + 294} ${YB - 26} h 5 v 50 h -5`} />
        </g>
        <Arrow x1={X0 + 304} y1={YB} x2={888} y2={YB} />
        <T x={(X0 + 304 + 888) / 2} y={YB - 9} anchor="middle" size={14}>
          softmax
        </T>
        <Sym x={931} y={276} base="p" sub="t,k" tail="(θ)" />
        <ProbBars base={YB + 32} p={[0.62, 0.38]} />
      </Frame>
    </Plate>
  );
}

/* --------------------------------------------------------------------------
   Slide 4: the pipeline (Figure 1, panels a to c), with the paper's own
   Electricity choice task.
   -------------------------------------------------------------------------- */

export function PipelinePlate() {
  const inputLines = [
    "<state> <q> … Which of these choices do you prefer?",
    "<opt> Choice 1: …; Percentage of renewables: 30%;",
    "      Monthly bill: $110 </opt>",
    "<opt> Choice 2: …; Percentage of renewables: 100%;",
    "      Monthly bill: $125 </opt>",
    "<decide>",
  ];
  // Panel b's illustrative output and panel c's one-hot human choice.
  const p = [0.62, 0.38];
  const y = [1, 0];
  return (
    <Plate>
      <Frame
        width={480}
        height={470}
        label="Choice training pipeline. Panel a: the Electricity choice task as standardized decision model input. Panel b: a pretrained LLM backbone with LoRA adapters feeds a pointer head that scores both options in one forward pass, and a softmax gives choice probabilities. Panel c: cross-entropy between the predicted probabilities and the respondent's observed choice updates the LoRA adapters and pointer head."
      >
        {/* (a) Choice task */}
        <T x={2} y={18} size={16} weight={700} family={SERIF}>
          (a) Choice task
        </T>
        <T x={478} y={18} anchor="end" size={13} fill={INK3} italic>
          Decision model input
        </T>
        <rect
          x={2}
          y={30}
          width={476}
          height={118}
          fill={PAPER}
          stroke={INK}
          strokeWidth={1.25}
        />
        <text
          x={12}
          y={52}
          fontSize={12.5}
          fill={INK}
          fontFamily={LABEL}
          xmlSpace="preserve"
        >
          {inputLines.map((l, i) => (
            <tspan key={i} x={12} dy={i === 0 ? 0 : 18}>
              {l}
            </tspan>
          ))}
        </text>
        <Arrow x1={240} y1={150} x2={240} y2={172} />

        {/* (b) Decision model */}
        <T x={2} y={192} size={16} weight={700} family={SERIF}>
          (b) Decision model
        </T>
        <Box x={2} y={204} w={170} h={80}>
          <T x={87} y={228} anchor="middle" size={14}>
            LLM backbone
          </T>
          <T x={87} y={246} anchor="middle" size={13} fill={INK3}>
            (Qwen3.5)
          </T>
          <rect
            x={27}
            y={254}
            width={120}
            height={22}
            fill={PAPER3}
            stroke={INK}
            strokeWidth={1}
          />
          <T x={87} y={270} anchor="middle" size={13}>
            LoRA θ
          </T>
        </Box>
        <Arrow x1={172} y1={244} x2={204} y2={244} />
        <Box x={206} y={218} w={124} h={52} thick>
          <T x={268} y={249} anchor="middle" size={14}>
            Pointer head θ
          </T>
        </Box>
        <Arrow x1={330} y1={244} x2={368} y2={244} />
        <T x={352} y={264} anchor="middle" size={11} fill={INK3}>
          softmax
        </T>
        {p.map((v, k) => (
          <g key={k}>
            <rect
              x={378 + k * 36}
              y={r2(272 - v * 70)}
              width={26}
              height={r2(v * 70)}
              fill={TRAINED}
              stroke={INK}
              strokeWidth={1}
            />
            <T x={391 + k * 36} y={288} anchor="middle" size={13}>
              {k + 1}
            </T>
          </g>
        ))}
        <line
          x1={372}
          x2={448}
          y1={272}
          y2={272}
          stroke={INK}
          strokeWidth={1.25}
        />
        <text
          x={452}
          y={226}
          fontFamily={LABEL}
          fontSize={14}
          fill={INK}
          textAnchor="end"
        >
          p
          <tspan baselineShift="sub" fontSize={10}>
            t,k
          </tspan>
          (θ)
        </text>

        {/* (c) Choice training */}
        <T x={2} y={330} size={16} weight={700} family={SERIF}>
          (c) Choice training
        </T>
        {[0, 1].map((k) => (
          <g key={k}>
            <rect
              x={10 + k * 62}
              y={r2(440 - p[k] * 80)}
              width={24}
              height={r2(p[k] * 80)}
              fill={TRAINED}
              stroke={INK}
              strokeWidth={1}
            />
            {y[k] > 0 ? (
              <rect
                x={36 + k * 62}
                y={r2(440 - y[k] * 80)}
                width={24}
                height={r2(y[k] * 80)}
                fill={HUMAN}
                stroke={INK}
                strokeWidth={1}
              />
            ) : null}
            <T x={35 + k * 62} y={456} anchor="middle" size={13}>
              {k + 1}
            </T>
          </g>
        ))}
        <line
          x1={4}
          x2={134}
          y1={440}
          y2={440}
          stroke={INK}
          strokeWidth={1.25}
        />
        <rect
          x={150}
          y={350}
          width={13}
          height={13}
          fill={TRAINED}
          stroke={INK}
          strokeWidth={1}
        />
        <text x={169} y={361} fontFamily={LABEL} fontSize={13} fill={INK}>
          p
          <tspan baselineShift="sub" fontSize={10}>
            t,k
          </tspan>
          (θ)
        </text>
        <rect
          x={150}
          y={372}
          width={13}
          height={13}
          fill={HUMAN}
          stroke={INK}
          strokeWidth={1}
        />
        <text x={169} y={383} fontFamily={LABEL} fontSize={13} fill={INK}>
          y
          <tspan baselineShift="sub" fontSize={10}>
            t,k
          </tspan>
          , observed choice
        </text>
        <Arrow x1={150} y1={420} x2={190} y2={420} />
        <Box x={192} y={396} w={130} h={48}>
          <T x={257} y={425} anchor="middle" size={14}>
            Cross-entropy
          </T>
        </Box>
        <Arrow x1={322} y1={420} x2={356} y2={420} />
        <Box x={358} y={396} w={120} h={48} thick>
          <T x={418} y={425} anchor="middle" size={14}>
            update θ
          </T>
        </Box>
      </Frame>
    </Plate>
  );
}

/* --------------------------------------------------------------------------
   Slide 6: part-worth error on the six held-out studies (Table 2, Figure 3).
   -------------------------------------------------------------------------- */

const STUDIES = [
  ["Consumer", "rights"],
  ["AI &", "offshoring"],
  ["Vaccine", "incentives"],
  ["Vaccine", "attributes"],
  ["Food", "labels"],
  ["Vending", "choice"],
];
/** Zero-slope null baseline per held-out study (Table 2 note). */
/** MSE_beta per held-out study: [Off-the-shelf, Electricity, Drones, Drones + Electricity]. */
const MSE: Record<Scale, number[][]> = {
  "0.8B": [
    [0.0098, 0.0055, 0.0069, 0.0049],
    [0.0077, 0.006, 0.0105, 0.0068],
    [0.0132, 0.0061, 0.0063, 0.0061],
    [0.0101, 0.0031, 0.0062, 0.0039],
    [0.0623, 0.0109, 0.0072, 0.0091],
    [0.0254, 0.001, 0.004, 0.0029],
  ],
  "4B": [
    [0.0032, 0.0036, 0.0032, 0.0025],
    [0.0232, 0.0023, 0.0045, 0.0058],
    [0.0064, 0.0036, 0.0041, 0.0051],
    [0.0372, 0.002, 0.0029, 0.0026],
    [0.0439, 0.0082, 0.0067, 0.0119],
    [0.0405, 0.0006, 0.0018, 0.0019],
  ],
  "9B": [
    [0.0037, 0.0032, 0.0026, 0.0028],
    [0.0123, 0.0021, 0.0019, 0.0027],
    [0.004, 0.0016, 0.0012, 0.0024],
    [0.0252, 0.0013, 0.001, 0.0011],
    [0.0907, 0.0049, 0.0079, 0.0036],
    [0.0998, 0.0007, 0.0006, 0.0008],
  ],
};
/** Log-scale y axis with power-of-ten ticks. */
function logScale(lo: number, hi: number, top: number, base: number) {
  const a = Math.log10(lo);
  const b = Math.log10(hi);
  return (v: number) =>
    r2(base - ((Math.log10(v) - a) / (b - a)) * (base - top));
}

export function PartWorthPlate() {
  const [scale, setScale] = useState<Scale>("9B");
  const W = 480;
  const left = 58;
  const right = 476;
  const top = 40;
  // Off-the-shelf against pooled choice training on Drones + Electricity (columns 0 and 3 of MSE).
  const SHOW = [
    { k: 0, label: "Off-the-shelf", fill: OFF },
    { k: 3, label: "Drones + Electricity", fill: TRAINED },
  ];
  const base = 250;
  const lo = 0.0004;
  const hi = 0.15;
  const py = logScale(lo, hi, top, base);
  const gw = (right - left) / STUDIES.length;
  const bw = 22;
  const data = MSE[scale];
  return (
    <Plate>
      <Frame
        width={W}
        height={base + 50}
        label={`Part-worth MSE on the six held-out test studies at ${scale}. ${STUDIES.map(
          (s, i) =>
            `${s.join(" ")}: ${SHOW.map((r) => `${r.label} ${data[i][r.k]}`).join(", ")}`,
        ).join(". ")}.`}
      >
        <Legend
          x={left}
          y={16}
          items={SHOW.map((r) => ({ label: r.label, fill: r.fill }))}
        />
        <line
          x1={left}
          x2={left}
          y1={top}
          y2={base}
          stroke={INK}
          strokeWidth={1.25}
        />
        {[0.001, 0.01, 0.1].map((t) => (
          <g key={t}>
            <line
              x1={left - 5}
              x2={left}
              y1={py(t)}
              y2={py(t)}
              stroke={INK}
              strokeWidth={1.25}
            />
            <line
              x1={left}
              x2={right}
              y1={py(t)}
              y2={py(t)}
              stroke={RULE}
              strokeWidth={0.75}
            />
            <T x={left - 9} y={r2(py(t) + 4)} anchor="end" size={12}>
              {String(t)}
            </T>
          </g>
        ))}
        <text
          transform={`translate(16 ${r2((top + base) / 2)}) rotate(-90)`}
          textAnchor="middle"
          fontFamily={LABEL}
          fontSize={13}
          fill={INK}
        >
          Part-worth MSE
        </text>
        <line
          x1={left}
          x2={right}
          y1={base}
          y2={base}
          stroke={INK}
          strokeWidth={1.25}
        />
        {STUDIES.map((s, i) => {
          const cx = left + gw * (i + 0.5);
          const x0 = cx - (bw * 2 + 2) / 2;
          return (
            <g key={s.join(" ")}>
              {SHOW.map((r, k) => (
                <rect
                  key={r.k}
                  x={r2(x0 + k * (bw + 2))}
                  y={py(data[i][r.k])}
                  width={bw}
                  height={r2(base - py(data[i][r.k]))}
                  fill={r.fill}
                  stroke={INK}
                  strokeWidth={1}
                />
              ))}
              <Lines x={r2(cx)} y={base + 18} lines={s} />
            </g>
          );
        })}
      </Frame>
      <Choice
        label="Model scale"
        bare
        value={scale}
        onChange={setScale}
        options={SCALES}
      />
    </Plate>
  );
}

/* --------------------------------------------------------------------------
   Slide 7: post-inference calibration with a human pilot (Figure 4, from the
   replication package), with the effective sample size of Web Appendix D.
   -------------------------------------------------------------------------- */

/** Effective sample size at the small pilot (Web Appendix D): [pilot n, off-the-shelf + pilot, choice-trained + pilot] by scale. */
const ESS: Record<string, Record<Scale, [number, number, number]>> = {
  "Consumer rights": {
    "0.8B": [36, 52, 66],
    "4B": [36, 84, 93],
    "9B": [36, 77, 88],
  },
  "AI & offshoring": {
    "0.8B": [36, 264, 295],
    "4B": [36, 105, 337],
    "9B": [36, 175, 601],
  },
  "Vaccine incentives": {
    "0.8B": [36, 48, 74],
    "4B": [36, 71, 83],
    "9B": [36, 89, 126],
  },
  "Vaccine attributes": {
    "0.8B": [36, 49, 66],
    "4B": [36, 41, 83],
    "9B": [36, 42, 148],
  },
  "Food labels": {
    "0.8B": [36, 47, 137],
    "4B": [36, 56, 122],
    "9B": [36, 44, 187],
  },
  "Vending choice": {
    "0.8B": [50, 58, 176],
    "4B": [50, 54, 235],
    "9B": [50, 52, 323],
  },
};

const SERIES = [
  { label: "Pilot alone", color: INK3, dash: "2 3", width: 1.75, col: 1 },
  {
    label: "Off-the-shelf + pilot",
    color: RULE2,
    dash: undefined,
    width: 2,
    col: 2,
  },
  {
    label: "Choice-trained + pilot",
    color: INK,
    dash: undefined,
    width: 2.5,
    col: 3,
  },
];

function fmtSmall(v: number) {
  if (v >= 0.1) return v.toFixed(1);
  if (v >= 0.01) return v.toFixed(2);
  if (v >= 0.001) return v.toFixed(3);
  return v.toFixed(4);
}

export function PilotPlate() {
  const [study, setStudy] = useState("Food labels");
  const [scale, setScale] = useState<Scale>("9B");
  const rows = PILOT.find((s) => s.study === study)!.models[scale];
  const [n0, , nEff] = ESS[study][scale];
  const W = 520;
  const left = 72;
  const right = 512;
  const top = 40;
  const base = 262;
  const ns = rows.map((r) => r[0]);
  const vals = rows.flatMap((r) => [r[1], r[2], r[3]]);
  const ylo = Math.min(...vals) / 1.3;
  const yhi = Math.max(...vals) * 1.3;
  const py = logScale(ylo, yhi, top, base);
  const xlo = Math.log10(ns[0]);
  const xhi = Math.log10(Math.max(ns[ns.length - 1], nEff));
  const px = (n: number) =>
    r2(left + 10 + ((Math.log10(n) - xlo) / (xhi - xlo)) * (right - left - 20));
  const yticks: number[] = [];
  for (
    let e = Math.floor(Math.log10(ylo));
    e <= Math.ceil(Math.log10(yhi));
    e++
  ) {
    for (const m of [1, 2, 5]) {
      const v = m * 10 ** e;
      if (v >= ylo && v <= yhi) yticks.push(v);
    }
  }
  // The choice-trained + pilot error at the small pilot, carried across to the pilot-alone size that matches it.
  const hy = py(rows.find((r) => r[0] === n0)![3]);
  const xs = px(n0);
  const xe = px(nEff);
  const labelled = (n: number) => Math.abs(px(n) - xe) > 46;
  const legendX = [left, left + 132, left + 300];
  return (
    <Plate>
      <Frame
        width={W}
        height={base + 50}
        label={`Part-worth MSE against human pilot size for ${study} at ${scale}. ${SERIES.map(
          (s) =>
            `${s.label}: ${rows.map((r) => `n = ${r[0]} ${fmtSmall(r[s.col])}`).join(", ")}`,
        ).join(
          ". ",
        )}. A pilot of n = ${n0} with the choice-trained model matches a pilot of ${nEff} alone.`}
      >
        {SERIES.map((s, i) => (
          <g key={s.label}>
            <line
              x1={legendX[i]}
              x2={legendX[i] + 24}
              y1={14}
              y2={14}
              stroke={s.color}
              strokeWidth={s.width}
              strokeDasharray={s.dash}
            />
            <T x={legendX[i] + 30} y={18} size={13}>
              {s.label}
            </T>
          </g>
        ))}
        <line
          x1={left}
          x2={left}
          y1={top}
          y2={base}
          stroke={INK}
          strokeWidth={1.25}
        />
        {yticks.map((t) => (
          <g key={t}>
            <line
              x1={left - 5}
              x2={left}
              y1={py(t)}
              y2={py(t)}
              stroke={INK}
              strokeWidth={1.25}
            />
            <line
              x1={left}
              x2={right}
              y1={py(t)}
              y2={py(t)}
              stroke={RULE}
              strokeWidth={0.75}
            />
            <T x={left - 9} y={r2(py(t) + 4)} anchor="end" size={12}>
              {fmtSmall(t)}
            </T>
          </g>
        ))}
        <text
          transform={`translate(16 ${r2((top + base) / 2)}) rotate(-90)`}
          textAnchor="middle"
          fontFamily={LABEL}
          fontSize={13}
          fill={INK}
        >
          Part-worth MSE
        </text>
        <line
          x1={left}
          x2={right}
          y1={base}
          y2={base}
          stroke={INK}
          strokeWidth={1.25}
        />
        <polyline
          points={`${xs},${base} ${xs},${hy} ${xe},${hy} ${xe},${base}`}
          fill="none"
          stroke={INK3}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        {ns.map((n) => (
          <g key={n}>
            <line
              x1={px(n)}
              x2={px(n)}
              y1={base}
              y2={base + 5}
              stroke={INK}
              strokeWidth={1.25}
            />
            {labelled(n) ? (
              <T x={px(n)} y={base + 19} anchor="middle" size={12}>
                {n}
              </T>
            ) : null}
          </g>
        ))}
        <line
          x1={xe}
          x2={xe}
          y1={base}
          y2={base + 5}
          stroke={INK}
          strokeWidth={1.25}
        />
        <text
          x={xe}
          y={base + 19}
          textAnchor="middle"
          fontFamily={LABEL}
          fontSize={12}
          fontWeight={700}
          fill={INK}
        >
          <tspan fontStyle="italic">n</tspan>
          <tspan dy={3} fontSize={9}>
            eff
          </tspan>
          <tspan dy={-3}> = {nEff}</tspan>
        </text>
        <T x={r2((left + right) / 2)} y={base + 42} anchor="middle" size={13}>
          Human pilot size n
        </T>
        {SERIES.map((s) => (
          <g key={s.label}>
            <path
              d={rows
                .map(
                  (r, i) => `${i === 0 ? "M" : "L"}${px(r[0])} ${py(r[s.col])}`,
                )
                .join("")}
              fill="none"
              stroke={s.color}
              strokeWidth={s.width}
              strokeDasharray={s.dash}
            />
            {rows.map((r) => (
              <circle
                key={r[0]}
                cx={px(r[0])}
                cy={py(r[s.col])}
                r={3}
                fill={s.color}
              />
            ))}
          </g>
        ))}
      </Frame>
      <Choice
        label="Study"
        bare
        dense
        value={study}
        onChange={setStudy}
        options={PILOT.map((s) => ({ id: s.study, label: s.study }))}
      />
      <Choice
        label="Model scale"
        bare
        value={scale}
        onChange={setScale}
        options={SCALES}
      />
    </Plate>
  );
}

/* --------------------------------------------------------------------------
   Slide 8: the open-weight release against its baselines (Web Appendix E).
   -------------------------------------------------------------------------- */

const RELEASE: {
  scale: string;
  rows: { model: string; v: number[]; best: boolean[] }[];
}[] = [
  {
    scale: "0.8B scale",
    rows: [
      {
        model: "KEV-0.8B (Off-the-shelf)",
        v: [1.576, 0.0207, 1.206, 0.03],
        best: [false, false, false, false],
      },
      {
        model: "KEV-0.8B (Drones + Electricity)",
        v: [0.901, 0.0072, 0.897, 0.0153],
        best: [false, false, false, false],
      },
      {
        model: "CHOICE-0.8B (8 datasets)",
        v: [0.885, 0.0055, 0.886, 0.0136],
        best: [true, true, true, true],
      },
    ],
  },
  {
    scale: "4B scale",
    rows: [
      {
        model: "KEV-4B (Off-the-shelf)",
        v: [1.174, 0.0078, 1.814, 0.0353],
        best: [false, false, false, false],
      },
      {
        model: "KEV-4B (Drones + Electricity)",
        v: [0.848, 0.0025, 0.854, 0.0099],
        best: [true, false, false, false],
      },
      {
        model: "CHOICE-4B (8 datasets)",
        v: [0.85, 0.0021, 0.842, 0.0091],
        best: [false, true, true, true],
      },
    ],
  },
  {
    scale: "9B scale",
    rows: [
      {
        model: "KEV-9B (Off-the-shelf)",
        v: [1.085, 0.0085, 1.866, 0.0385],
        best: [false, false, false, false],
      },
      {
        model: "KEV-9B (Drones + Electricity)",
        v: [0.839, 0.0018, 0.844, 0.0086],
        best: [false, false, false, false],
      },
      {
        model: "CHOICE-9B (8 datasets)",
        v: [0.838, 0.0013, 0.84, 0.0078],
        best: [true, true, true, true],
      },
    ],
  },
];

export function ReleaseTable() {
  const th = "px-3 pb-2 pt-1 font-semibold text-[var(--ink)]";
  return (
    <table className="w-full max-w-[60rem] border-collapse text-left text-[0.95rem] leading-snug text-[var(--ink-2)]">
      <thead>
        <tr className="border-t-2 border-[var(--ink)]">
          <th className={th} rowSpan={2}>
            Model
          </th>
          <th className={`${th} text-center`} colSpan={2}>
            Flights
          </th>
          <th className={`${th} text-center`} colSpan={2}>
            EV adoption
          </th>
        </tr>
        <tr className="border-b border-[var(--ink)]">
          {["nCE", "MSE", "nCE", "MSE"].map((m, i) => (
            <th key={i} className={`${th} text-right font-normal`}>
              {m}
              {m === "MSE" ? <sub>β</sub> : null}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="border-b-2 border-[var(--ink)]">
        {RELEASE.map((g) => (
          <React.Fragment key={g.scale}>
            <tr>
              <td
                colSpan={5}
                className="px-3 pb-0 pt-1.5 italic text-[var(--ink-3)]"
              >
                {g.scale}
              </td>
            </tr>
            {g.rows.map((r) => (
              <tr
                key={r.model}
                className="border-b border-[var(--rule)] last:border-b-0"
              >
                <td className="px-3 py-1">{r.model}</td>
                {r.v.map((v, i) => (
                  <td
                    key={i}
                    className={`px-3 py-1 text-right tabular-nums ${r.best[i] ? "font-bold text-[var(--ink)]" : ""}`}
                  >
                    {i % 2 === 0 ? v.toFixed(3) : v.toFixed(4)}
                  </td>
                ))}
              </tr>
            ))}
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}
