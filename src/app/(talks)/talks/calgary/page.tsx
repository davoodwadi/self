import React from "react";
import type { Metadata } from "next";
import { Slide } from "@/components/slide-components/SlideComponents";
import "./apa.css";
import { Ruled } from "@/app/(courses-mra)/courses/marketing-research-analytics/_visuals/kit";
import DeckKeys, { type DeckSection } from "./_components/DeckKeys";
import {
  PositionCurvePlate,
  SponsorDesign,
  ToolLabBoard,
} from "./_components/Plates";
import {
  DebiasBars,
  MediationPlate,
  SponsorBars,
  ToolLabBars,
} from "./_components/Bars";
import { CoffeeShelf } from "./_components/Coffee";
import { ToolPreviews } from "./_components/ToolPreviews";
import { ExactPlate, PassAtOnePlate } from "./_components/Methods";
import {
  ChoiceDistPlate,
  CollapsePlate,
  PartWorthPlate,
  PilotPlate,
  TrainingPlate,
  ArchitecturePlate,
} from "./_components/MsPlates";
import { M } from "./_components/M";

// The Calgary interview deck in the plain APA style of /talks/guelph-plain.
// Every word comes verbatim from slides.md beside this file.

export const metadata: Metadata = {
  title: "AI as Synthetic Respondents and Surrogate Consumers | Davood Wadi",
  description:
    "Interview presentation in plain APA style, Marketing Area, Haskayne School of Business, University of Calgary.",
  robots: { index: false, follow: false },
};

const KEY = "text-[var(--signal)]";
const LINK =
  "underline decoration-[var(--rule-2)] underline-offset-4 hover:text-[var(--signal)]";
const BODY =
  "text-[1.25rem] leading-relaxed text-[var(--ink-2)] [&_strong]:font-semibold [&_strong]:text-[var(--ink)]";

/** The navigator's dots: one per section, so a paper's slides share a dot. */
const SECTIONS: DeckSection[] = [
  { label: "Title", ids: ["title"] },
  { label: "Research agenda", ids: ["agenda"] },
  {
    label: "Training decision models for simulating human respondents",
    ids: ["ms-models", "ms-problem", "ms-method", "ms-transfer", "ms-pilot"],
  },
  {
    label: "Shopping by Algorithm",
    ids: ["shopping-question", "tool-lab", "pricing"],
  },
  { label: "Future research at Haskayne", ids: ["future"] },
  { label: "Teaching", ids: ["teaching"] },
  { label: "Thank you", ids: ["thanks"] },
  {
    label: "Backup: Marketing Science details",
    ids: ["ms-design", "backup-ms"],
  },
  {
    label: "Backup: Whom Do AI Agents Serve?",
    ids: ["backup-sponsor-question", "backup-sponsor", "backup-sponsor-fix"],
  },
  {
    label: "Backup: Does Rank Still Matter?",
    ids: ["backup-rank-method", "backup-rank"],
  },
  {
    label: "Backup: Measurement foundation",
    ids: ["backup-emnlp", "backup-etc"],
  },
  { label: "Backup: Behavioral foundation", ids: ["backup-foundation"] },
];

/** Numbers each slide's folio. */
function Deck({ children }: { children: React.ReactNode }) {
  const slides = React.Children.toArray(children).filter(
    React.isValidElement,
  ) as React.ReactElement<React.ComponentProps<typeof Slide>>[];
  return (
    <div className="apa relative min-h-screen bg-[var(--paper)] text-[var(--ink-2)]">
      <DeckKeys sections={SECTIONS} />
      {slides.map((s, i) =>
        React.cloneElement(s, { __index: i + 1, __total: slides.length }),
      )}
    </div>
  );
}

/** The small line above a heading. */
function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[1.1rem] text-[var(--ink-3)]">{children}</p>;
}

/** The slide's claim in bold. */
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="type-h1 mb-8 max-w-[44ch] !text-[clamp(2rem,3.4vw,2.9rem)] !leading-[1.15]">
      {children}
    </h2>
  );
}

/** A dataset, model or tool name from the code, in the deck's one typeface. */
function Code({ children }: { children: React.ReactNode }) {
  return <code className="text-[1em] text-[var(--ink)]">{children}</code>;
}

/** Text column beside a plate. */
function Split({
  children,
  plate,
  wide = false,
}: {
  children: React.ReactNode;
  plate: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={`grid w-full items-center gap-10 lg:gap-14 ${
        wide
          ? "lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)]"
          : "lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
      }`}
    >
      <div className="flex min-w-0 flex-col gap-5">{children}</div>
      <div className="min-w-0">{plate}</div>
    </div>
  );
}

/** Labelled equations in order, ruled like Points: the math on its own line, then its symbols named. */
function Derivation({
  steps,
}: {
  steps: { label: string; math: string; key?: [string, string][] }[];
}) {
  return (
    <ol className="flex flex-col gap-5">
      {steps.map((s, i) => (
        <li
          key={s.label}
          className={`border-t pt-2.5 ${i === 0 ? "border-[var(--ink)]" : "border-[var(--rule-2)]"}`}
        >
          <strong className={`${BODY} block text-[1.15rem]`}>{s.label}</strong>
          <div className="mt-2 text-[1.5rem] text-[var(--ink)]">
            <M display>{s.math}</M>
          </div>
          {s.key ? (
            <p className="mt-1.5 flex gap-x-6 text-[1.05rem] text-[var(--ink-3)]">
              {s.key.map(([sym, term]) => (
                <span key={term}>
                  <M>{sym}</M> {term}
                </span>
              ))}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/** Ruled bullets: the first under a heavy rule, the rest under light rules. */
function Points({
  items,
  size = "1.1rem",
}: {
  items: React.ReactNode[];
  size?: string;
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li
          key={i}
          className={`${BODY} border-t pt-2.5 ${i === 0 ? "border-[var(--ink)]" : "border-[var(--rule-2)]"}`}
          style={{ fontSize: size }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

const MS_KICKER = (
  <>
    Training decision models for simulating human respondents (
    <em>Marketing Science</em>, under review)
  </>
);
const SBA_KICKER = (
  <>
    Shopping by Algorithm (<em>JAMS</em>, major revision)
  </>
);
const JBR_KICKER = (
  <>
    Whom Do AI Agents Serve? (<em>JBR</em>, under review)
  </>
);
const RANK_KICKER = (
  <>
    Does Rank Still Matter? (<em>Marketing Letters</em>, under review)
  </>
);

const COURSES: [string, string][] = [
  ["Applications of AI in Business", "/courses/ai-in-business"],
  ["Marketing Research and Analytics", "/courses/marketing-research-analytics"],
  ["Digital Marketing and E-commerce", "/courses/digital-marketing-ecommerce"],
  ["Marketing Strategy", "/courses/marketing-strategy"],
  ["Consumer Behaviour", "/courses/consumer-behavior"],
  ["Digital Transformation", "/courses/digital-transformation"],
  ["Introduction to Marketing", "/courses/intro-marketing"],
];

/** Slide 2: the three research streams, one row per paper, venues in their own columns. */
const AGENDA: { stream: string; rows: [string, string, string][] }[] = [
  {
    stream: "AI as synthetic respondents",
    rows: [
      [
        "Choice-trained decision models for conjoint inference",
        "Marketing Science",
        "Under review",
      ],
      ["Monte-Carlo evaluation of LLMs", "Findings of EMNLP", "Published 2025"],
      ["Token-level attitude measurement", "ACL 2027", "In preparation"],
    ],
  },
  {
    stream: "AI as surrogate consumers",
    rows: [
      ["Pricing cues and information search", "JAMS", "Major revision"],
      ["Principal-agent sponsorship bias", "JBR", "Under review"],
      ["Search ranking and position bias", "Marketing Letters", "Under review"],
    ],
  },
  {
    stream: "Behavioral foundation",
    rows: [
      [
        "Performance-contingent incentives for online reviews",
        "JRIM",
        "Published 2026",
      ],
      [
        "Altruistic and financial appeals for online reviews",
        "JECR",
        "Published 2026",
      ],
    ],
  },
];

function AgendaTable() {
  const th = "px-2 pb-2 pt-1.5 font-semibold text-[var(--ink)]";
  return (
    <table className="w-full border-collapse text-left text-[1.3rem] leading-snug text-[var(--ink-2)]">
      <thead>
        <tr className="border-y-2 border-[var(--ink)]">
          <th className={th}>Project</th>
          <th className={th}>Venue</th>
          <th className={th}>Status</th>
        </tr>
      </thead>
      <tbody className="border-b-2 border-[var(--ink)]">
        {AGENDA.map((g, gi) => (
          <React.Fragment key={g.stream}>
            <tr className={gi > 0 ? "border-t border-[var(--ink)]" : undefined}>
              <td colSpan={3} className="px-2 pb-1 pt-3">
                <strong className="text-[var(--ink)]">{g.stream}</strong>
              </td>
            </tr>
            {g.rows.map(([topic, venue, status]) => (
              <tr
                key={topic}
                className="border-b border-[var(--rule)] last:border-b-0"
              >
                <td className="px-2 py-1.5 pl-6">{topic}</td>
                <td className="whitespace-nowrap px-2 py-1.5">
                  <em>{venue}</em>
                </td>
                <td className="whitespace-nowrap px-2 py-1.5 text-[var(--ink-3)]">
                  {status}
                </td>
              </tr>
            ))}
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}

/** Slide 5: the manuscript's Table 1, grouped by the role each dataset plays. */
const DATASETS: {
  role: React.ReactNode;
  rows: [string, string, string, number, number, number][];
}[] = [
  {
    role: (
      <>
        <em>Training:</em> 2 × 2 design across <Code>KEV-0.8B</Code>,{" "}
        <Code>4B</Code>, and <Code>9B</Code>
      </>
    ),
    rows: [
      [
        "Electricity",
        "Wu 2025",
        "Monthly bill, renewable share, local renewables",
        2,
        1861,
        18591,
      ],
      [
        "Drones",
        "Berke et al. 2023",
        "Delivery fee, wait time, drone privacy",
        2,
        3625,
        36297,
      ],
    ],
  },
  {
    role: (
      <>
        <em>Validation:</em> checkpoint selection by chance-normalized
        cross-entropy (<M>{String.raw`\mathrm{nCE}`}</M>)
      </>
    ),
    rows: [
      [
        "Flights",
        "Goldfarb et al. 2026",
        "Ticket price, sustainable aviation fuel, airline, baggage, legroom, seat",
        2,
        1000,
        5000,
      ],
      [
        "EV adoption",
        "Forsythe et al. 2023",
        "Vehicle price, operating cost, powertrain and range, brand origin, fast charging, acceleration",
        3,
        1626,
        24390,
      ],
    ],
  },
  {
    role: (
      <>
        <em>Held-out test:</em> unseen in training and checkpoint selection,
        evaluated on y-standardized OLS part-worth error (
        <M>{String.raw`\mathrm{MSE}_\beta`}</M>)
      </>
    ),
    rows: [
      [
        "Consumer rights",
        "Kantorowicz-Reznichenko et al. 2026",
        "Laptop and laundry price, brand, specs, warranty, privacy, liability, conflict resolution",
        2,
        2242,
        26823,
      ],
      [
        "AI & offshoring",
        "Magistro et al. 2026",
        "Smartphone price, customer service, factory, and data science jobs",
        5,
        5525,
        21005,
      ],
      [
        "Vaccine incentives",
        "Kreps et al. 2021",
        "Co-pay or cash incentive, efficacy, mild side effects, FDA approval, manufacturer",
        2,
        1096,
        7672,
      ],
      [
        "Vaccine attributes",
        "Kreps et al. 2020",
        "Efficacy, duration, side effects, FDA approval, origin, endorsements",
        3,
        1971,
        9855,
      ],
      [
        "Food labels",
        "Grummon et al. 2025",
        "Front-of-package warning labels (6 arms)",
        3,
        5633,
        33798,
      ],
      [
        "Vending choice",
        "Grummon et al. 2023",
        "Front-of-package beverage and snack labels (4 systems)",
        16,
        7943,
        15886,
      ],
    ],
  },
];

function DatasetTable() {
  const th = "px-2 pb-2 pt-1.5 font-semibold text-[var(--ink)]";
  const num = "px-2 py-1 text-right tabular-nums";
  return (
    <div className="w-full">
      <table className="w-full border-collapse text-left text-[1rem] leading-snug text-[var(--ink-2)]">
        <thead>
          <tr className="border-y-2 border-[var(--ink)]">
            <th className={th}>Dataset</th>
            <th className={th}>Attributes</th>
            <th className={`${th} text-right`}>
              <M>K</M>
            </th>
            <th className={`${th} text-right`}>
              <M>N</M>
            </th>
            <th className={`${th} text-right`}>Tasks</th>
          </tr>
        </thead>
        <tbody className="border-b-2 border-[var(--ink)]">
          {DATASETS.map((g, gi) => (
            <React.Fragment key={gi}>
              <tr
                className={gi > 0 ? "border-t border-[var(--ink)]" : undefined}
              >
                <td
                  colSpan={5}
                  className="px-2 pb-0.5 pt-2 text-[var(--ink-3)]"
                >
                  {g.role}
                </td>
              </tr>
              {g.rows.map(([name, cite, attrs, k, n, tasks]) => (
                <tr
                  key={name}
                  className="border-b border-[var(--rule)] last:border-b-0"
                >
                  <td className="whitespace-nowrap px-2 py-1">
                    <span className="text-[var(--ink)]">{name}</span>{" "}
                    <span className="text-[0.92em] text-[var(--ink-3)]">
                      ({cite})
                    </span>
                  </td>
                  <td className="px-2 py-1">{attrs}</td>
                  <td className={num}>{k}</td>
                  <td className={num}>{n.toLocaleString("en-US")}</td>
                  <td className={num}>{tasks.toLocaleString("en-US")}</td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
      <p className="mt-2 px-2 text-[0.95rem] text-[var(--ink-3)]">
        <M>K</M>: response options per task. <M>N</M>: respondents.
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <Deck>
      {/* 1. Title */}
      <Slide id="title" align="center">
        <div className="mx-auto w-full max-w-[64rem]">
          <p className="mb-10 text-[1.05rem] text-[var(--ink-2)]">
            Candidate for Assistant Professor in Marketing, Haskayne School of
            Business, University of Calgary
          </p>
          <h1 className="type-display mx-auto max-w-[24ch] !text-[clamp(2.6rem,4.6vw,4rem)] !leading-[1.15]">
            AI as <span className={KEY}>synthetic respondents</span> and{" "}
            <span className={KEY}>surrogate consumers</span>
          </h1>
          <div className="mt-12 flex flex-col items-center gap-3">
            <p className="text-[1.25rem] text-[var(--ink-2)]">
              <strong className="font-semibold text-[var(--ink)]">
                Davood Wadi, PhD
              </strong>{" "}
              (Marketing, AI specialization, HEC Montréal)
            </p>
            <ul className="mt-4 space-y-1 text-[1.05rem] text-[var(--ink-2)]">
              <li>
                Researcher, McGill Centre for the Convergence of Health and
                Economics, McGill University
              </li>
              <li>Research Collaborator, General Motors R&amp;D</li>
            </ul>
          </div>
        </div>
      </Slide>

      {/* 2. Research agenda */}
      <Slide id="agenda" border>
        <Kicker>Research agenda</Kicker>
        <Heading>
          <span className={KEY}>Empirical methods</span> and behavioral theory
          for <span className="whitespace-nowrap">AI-mediated</span> markets
        </Heading>
        <div className="mt-10 w-full max-w-[64rem]">
          <AgendaTable />
        </div>
      </Slide>

      {/* 3. Marketing Science: decision models versus generative LLMs */}
      <Slide id="ms-models" border>
        <Kicker>{MS_KICKER}</Kicker>
        <Heading>
          <span className={KEY}>Decision models</span> versus generative LLMs
        </Heading>
        <div className="w-full">
          <ArchitecturePlate />
        </div>
      </Slide>

      {/* 3. Marketing Science: the problem */}
      <Slide id="ms-problem" border>
        <Kicker>
          Training decision models for simulating human respondents (
          <em>Marketing Science</em>, under review)
        </Kicker>
        <Heading>
          Off-the-shelf foundation models <span className={KEY}>bias</span>{" "}
          econometric inference
        </Heading>
        <div className="mx-auto w-full max-w-[36rem]">
          <CollapsePlate />
        </div>
      </Slide>

      {/* 4. Marketing Science: the method */}
      <Slide id="ms-method" border>
        <Kicker>{MS_KICKER}</Kicker>
        <Heading>
          <span className={KEY}>Choice training</span> as conditional maximum
          likelihood estimation
        </Heading>
        <div className="w-full">
          <TrainingPlate />
        </div>
      </Slide>

      {/* 6. Marketing Science: unseen-study transfer */}
      <Slide id="ms-transfer" border>
        <Kicker>{MS_KICKER}</Kicker>
        <Heading>
          Part-worth error on <span className={KEY}>unseen studies</span>
        </Heading>
        <div className="mx-auto w-full max-w-[52rem]">
          <PartWorthPlate />
        </div>
      </Slide>

      {/* 7. Marketing Science: post-inference calibration */}
      <Slide id="ms-pilot" border>
        <Kicker>{MS_KICKER}</Kicker>
        <Heading>
          Human pilot <span className={KEY}>calibration</span>
        </Heading>
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Derivation
            steps={[
              {
                label: "Weighted average",
                math: String.raw`\boldsymbol{\beta}(\lambda) = (1 - \lambda)\,\boldsymbol{\beta}_{\theta} + \lambda\,\boldsymbol{\beta}_{n}`,
                key: [
                  [String.raw`\boldsymbol{\beta}_{\theta}`, "decision model"],
                  [String.raw`\boldsymbol{\beta}_{n}`, "human pilot"],
                ],
              },
              {
                label: "Expected squared error",
                math: String.raw`\mathrm{MSE}(\lambda) \approx (1 - \lambda)^2 B_\theta^2 + \lambda^2 V_n`,
                key: [
                  [String.raw`B_\theta^2`, "squared bias"],
                  [String.raw`V_n`, "sampling MSE"],
                ],
              },
              {
                label: "Oracle pilot weight",
                math: String.raw`\lambda^* = \frac{B_\theta^2}{B_\theta^2 + V_n}`,
              },
              {
                label: "Empirical Bayes estimator",
                math: String.raw`\begin{aligned} \hat{\lambda} &= \frac{\max(D^2 - \hat{V}_n,\, 0)}{\max(D^2 - \hat{V}_n,\, 0) + \hat{V}_n} \\[14pt] \boldsymbol{\beta}_{\mathrm{EB}} &= (1 - \hat{\lambda})\,\boldsymbol{\beta}_{\theta} + \hat{\lambda}\,\boldsymbol{\beta}_{n} \end{aligned}`,
                key: [
                  [String.raw`D^2`, "squared discrepancy"],
                  [String.raw`\hat{V}_n`, "jackknife estimate"],
                ],
              },
            ]}
          />
          <PilotPlate />
        </div>
      </Slide>

      {/* 9. Shopping by Algorithm: the question */}
      <Slide id="shopping-question" border>
        <Kicker>
          Shopping by Algorithm (<em>JAMS</em>, major revision)
        </Kicker>
        <Heading>
          Pricing cues and <span className={KEY}>AI shopping agents</span>
        </Heading>
        <Split plate={<CoffeeShelf />}>
          <Points
            size="1.2rem"
            items={[
              <>
                <strong className="block">Pricing cues</strong>
                Just-below pricing and promotional framing were engineered to
                exploit human bounded rationality.
              </>,
              <>
                <strong className="block">Prior work</strong>
                LLMs behave both rationally and heuristically, and
                heuristic-like behavior is treated as a static defect learned in
                training.
              </>,
              <>
                <strong className="block">Our proposal</strong>
                Heuristic-like choice depends on the information the AI agent
                holds when it chooses, shaped by retailers (the cost of
                retrieving product attributes) and by consumers (the goal
                prompt).
              </>,
            ]}
          />
        </Split>
      </Slide>

      {/* 10. Shopping by Algorithm: Tool-Lab */}
      <Slide id="tool-lab" border>
        <Kicker>{SBA_KICKER}</Kicker>
        <Heading>
          <span className={KEY}>Tool-Lab</span>: information-board process
          tracing for AI shopping agents
        </Heading>
        <ToolLabBoard
          intro={
            <Points
              size="1.2rem"
              items={[
                <>
                  <span className="block">
                    Product attributes placed behind costly tool calls (
                    <Code>inspect_cell</Code>).
                  </span>
                  <span className="block">
                    The AI agent calls <Code>submit_choice</Code> to finalize
                    its choice.
                  </span>
                </>,
                <>
                  2 (Acquisition cost: $0 vs. $10) × 2 (Goal prompt: specific
                  vs. vague), across 8 LLMs
                </>,
              ]}
            />
          }
        />
      </Slide>

      {/* 11. Shopping by Algorithm: the result */}
      <Slide id="pricing" border>
        <Kicker>{SBA_KICKER}</Kicker>
        <Heading>
          <span className={KEY}>Pricing-cue susceptibility</span> under
          acquisition costs
        </Heading>
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]">
          <Points
            size="1.2rem"
            items={[
              <>
                <strong className="block">For firms</strong>
                Price cues are still effective for AI as shoppers.
              </>,
              <>
                <strong className="block">For consumers</strong>A specific goal
                prompt preserves diagnostic acquisition and choice optimality.
              </>,
              <>
                <strong className="block">For retailers</strong>
                The information architecture of online marketplaces should be
                designed in a way that reduces friction in information
                acquisition.
              </>,
            ]}
          />
          <div className="min-w-0">
            <ToolLabBars />
          </div>
        </div>
      </Slide>

      {/* 12. Future research */}
      <Slide id="future" border>
        <Kicker>Future research at Haskayne</Kicker>
        <Heading>
          <span className={KEY}>Five-year agenda</span>
        </Heading>
        <div className="grid w-full gap-x-14 gap-y-12 md:grid-cols-2">
          {[
            {
              t: "Distributional silicon sampling",
              d: "Train decision models on segment-level marginal distributions to approximate consumer heterogeneity across segments on unseen marketing studies.",
            },
            {
              t: "Storefront design for delegated shoppers",
              d: "Model dynamic pricing, attribute accessibility, and ranking algorithms in multi-agent marketplaces alongside human consumers.",
            },
            {
              t: "Algorithmic auditing and governance",
              d: "Combine token-level measurement and context distillation to detect and remove undisclosed conflicts of interest in retail media and digital health.",
            },
            {
              t: "Funding and partnerships",
              d: "Pursue SSHRC Insight Development and Insight Grants, plus NSERC Alliance and Mitacs Accelerate building on my General Motors R&D collaboration.",
            },
          ].map((c) => (
            <Ruled key={c.t}>
              <p className="type-h2 !text-[1.6rem]">
                <strong className="font-semibold">{c.t}</strong>
              </p>
              <p className={`${BODY} mt-2.5 !text-[1.3rem]`}>{c.d}</p>
            </Ruled>
          ))}
        </div>
      </Slide>

      {/* 13. Teaching */}
      <Slide id="teaching" border>
        <Kicker>Teaching</Kicker>
        <Heading>
          Courses in <span className={KEY}>marketing analytics and AI</span>
        </Heading>
        <div className="grid w-full items-start gap-14 lg:grid-cols-2">
          <section
            className={`${BODY} border-t border-[var(--ink)] pt-2.5 !text-[1.2rem]`}
          >
            <strong className="block">Courses developed</strong>
            <ul className="mt-1">
              {COURSES.map(([name, href]) => (
                <li key={name} className="border-b border-[var(--rule)] py-2">
                  <a className={LINK} href={href}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <Points
            size="1.2rem"
            items={[
              <>
                <strong className="block">Teaching experience</strong>
                MBA courses at UCW, graduate Machine Learning at HEC Montréal,
                executive programs with MIT Professional Education, Johns
                Hopkins, UT Austin, and Microsoft
              </>,
              <>
                <strong className="block">Teaching tools</strong>
                <ToolPreviews
                  tools={[
                    {
                      name: "davoodwadi.com/courses",
                      href: "/courses",
                      label: <Code>davoodwadi.com/courses</Code>,
                    },
                    {
                      name: "Anchor",
                      href: "https://anchor.davoodwadi.com",
                      label: <em>Anchor</em>,
                    },
                    {
                      name: "Spreed.dev",
                      href: "https://spreed.dev",
                      label: <em>Spreed.dev</em>,
                    },
                    {
                      name: "Behavioral-LLM",
                      href: "https://behavioral-llm.com",
                      label: <em>Behavioral-LLM</em>,
                    },
                  ]}
                />
              </>,
            ]}
          />
        </div>
      </Slide>

      {/* 14. Thank you */}
      <Slide id="thanks" border>
        <div className="grid w-full items-end gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
          <h2 className="type-display !text-[clamp(3.6rem,8vw,7.2rem)] !leading-[0.95]">
            Thank you.
          </h2>
          <div className="min-w-0">
            <div className="border-t-2 border-[var(--ink)] pt-5">
              <p className="text-[1.25rem] text-[var(--ink-2)]">
                <strong className="font-semibold text-[var(--ink)]">
                  Davood Wadi
                </strong>
              </p>
              <dl className="mt-5">
                {[
                  ["Email", "davood.wadi@hec.ca", "mailto:davood.wadi@hec.ca"],
                  ["Website", "davoodwadi.com", "https://davoodwadi.com"],
                  ["Courses", "davoodwadi.com/courses", "/courses"],
                ].map(([k, v, href]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[7rem_minmax(0,1fr)] items-baseline gap-x-6 border-b border-[var(--rule)] py-3"
                  >
                    <dt className="text-[1rem] text-[var(--ink-3)]">{k}:</dt>
                    <dd className="min-w-0 truncate">
                      <a
                        className={`text-[clamp(1.15rem,1.6vw,1.45rem)] text-[var(--ink)] ${LINK}`}
                        style={{ fontFamily: "var(--font-heading)" }}
                        href={href}
                      >
                        {v}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Slide>

      {/* Backup: Marketing Science datasets */}
      <Slide id="ms-design" border>
        <Kicker>{MS_KICKER}</Kicker>
        <Heading>
          Empirical <span className={KEY}>choice studies</span>
        </Heading>
        <DatasetTable />
      </Slide>

      {/* Backup 1: Marketing Science details */}
      <Slide id="backup-ms" border>
        <Kicker>{MS_KICKER}</Kicker>
        <Heading>
          Choice distributions on unseen{" "}
          <span className={KEY}>high- and low-entropy</span> tasks
        </Heading>
        <Split plate={<ChoiceDistPlate />}>
          <Points
            size="1.5rem"
            items={[
              <>
                <strong>High-entropy tasks</strong>
              </>,
              <>
                <strong>Low-entropy tasks</strong>
              </>,
              <>
                <strong>Effective sample size</strong>
              </>,
            ]}
          />
        </Split>
      </Slide>

      {/* Backup 2: sponsorship question and design */}
      <Slide id="backup-sponsor-question" border>
        <Kicker>
          Whom Do AI Agents Serve? (<em>JBR</em>, under review)
        </Kicker>
        <Heading>
          <span className={KEY}>Delegating principal</span> and sponsored
          listings
        </Heading>
        <Split plate={<SponsorDesign />}>
          <Points
            size="1.25rem"
            items={[
              <>
                <strong>Persuasion knowledge</strong>
              </>,
              <>
                <strong>Role adoption</strong>
              </>,
              <>
                <strong className="block">Design</strong>2 (Sponsorship: organic
                vs. sponsored) × 2 (Principal: consumer vs. platform delegation)
              </>,
            ]}
          />
        </Split>
      </Slide>

      {/* Backup 3: sponsorship results */}
      <Slide id="backup-sponsor" border>
        <Kicker>{JBR_KICKER}</Kicker>
        <Heading>
          Delegation, <span className={KEY}>skepticism</span>, and the
          sponsorship penalty
        </Heading>
        <div className="grid w-full gap-6 lg:grid-cols-3">
          {[
            <>
              <strong className="block">Target choice</strong>
              Study 1, Gemini 3.1 Pro
            </>,
            <>
              <strong className="block">Pre-choice skepticism</strong>
            </>,
            <>
              <strong className="block">Moderated mediation</strong>
              PROCESS Model 8
            </>,
          ].map((t, i) => (
            <p
              key={i}
              className={`${BODY} border-t border-[var(--ink)] pt-2.5 !text-[1.15rem]`}
            >
              {t}
            </p>
          ))}
        </div>
        <div className="mt-6 grid w-full items-center gap-10 lg:grid-cols-2">
          <div className="mx-auto w-full max-w-[26rem]">
            <SponsorBars />
          </div>
          <MediationPlate />
        </div>
      </Slide>

      {/* Backup 4: consumer-aligned training */}
      <Slide id="backup-sponsor-fix" border>
        <Kicker>{JBR_KICKER}</Kicker>
        <Heading>
          <span className={KEY}>Consumer-aligned training</span> for
          role-induced sponsorship bias
        </Heading>
        <Split plate={<DebiasBars />}>
          <Points
            size="1.25rem"
            items={[
              <>
                <strong className="block">Decision models</strong>
                Study 1, Latin-square hotel stimuli
              </>,
              <>
                <strong className="block">Consumer-aligned training</strong>
                Study 3, <Code>KEV-9B</Code> trained on non-hotel retail
                categories
              </>,
            ]}
          />
        </Split>
      </Slide>

      {/* Backup 5: search rank, question and method */}
      <Slide id="backup-rank-method" border>
        <Kicker>
          Does Rank Still Matter? (<em>Marketing Letters</em>, under review)
        </Kicker>
        <Heading>
          <span className={KEY}>Search ranking</span> under AI delegation
        </Heading>
        <div className="grid w-full gap-8 md:grid-cols-3">
          {[
            {
              t: "Simulated hotel search",
              d: <>Randomized listing order, human benchmark (Ursu 2018)</>,
            },
            {
              t: "Tool calls",
              d: (
                <>
                  <Code>inspect</Code> and <Code>submit_choice</Code>
                </>
              ),
            },
            {
              t: "Scale",
              d: (
                <>
                  LLMs × reasoning-effort levels, repeated Monte-Carlo sessions
                </>
              ),
            },
          ].map((c) => (
            <Ruled key={c.t}>
              <p className="type-h2 !text-[1.5rem]">
                <strong className="font-semibold">{c.t}</strong>
              </p>
              <p className={`${BODY} mt-2`}>{c.d}</p>
            </Ruled>
          ))}
        </div>
      </Slide>

      {/* Backup 6: search rank, results */}
      <Slide id="backup-rank" border>
        <Kicker>{RANK_KICKER}</Kicker>
        <Heading>
          <span className={KEY}>Lost-in-the-middle</span> effect in AI agent
          search
        </Heading>
        <Split plate={<PositionCurvePlate />}>
          <Points
            size="1.5rem"
            items={[
              <>
                <strong>Inspection pattern</strong>
              </>,
              <>
                <strong>Reasoning effort</strong>
              </>,
              <>
                <strong>Cost tradeoff</strong>
              </>,
            ]}
          />
        </Split>
      </Slide>

      {/* Backup 7: EMNLP */}
      <Slide id="backup-emnlp" border>
        <Kicker>
          Measurement foundation (<em>Findings of EMNLP 2025</em>, with Marc
          Fredette)
        </Kicker>
        <Heading>
          A <span className={KEY}>Monte-Carlo sampling framework</span> for
          reliable behavioral evaluation of LLMs
        </Heading>
        <Split plate={<PassAtOnePlate sampling />}>
          <Points
            size="1.25rem"
            items={[
              <>
                <strong className="block">Problem</strong>
                <Code>pass@1</Code> evaluation
              </>,
              <>
                <strong className="block">Framework</strong>
                Unbiased, consistent, asymptotically normal Monte-Carlo mean of{" "}
                <M>{String.raw`K`}</M> draws
              </>,
              <>
                <strong className="block">Sample size</strong>
                Smallest <M>{String.raw`K`}</M> powered for small effects
              </>,
            ]}
          />
        </Split>
      </Slide>

      {/* Backup 8: Every Token Counts */}
      <Slide id="backup-etc" border>
        <Kicker>
          Measurement foundation (<em>ACL 2027</em>, in preparation, with Mohsen
          Ghodrat &amp; Matthew Philp)
        </Kicker>
        <Heading>
          Every Token Counts: <span className={KEY}>exact</span> Likert-scale
          distributions in one forward pass
        </Heading>
        <Split plate={<ExactPlate />}>
          <Points
            size="1.25rem"
            items={[
              <>
                <strong className="block">Zero sampling error</strong>
                Token log-probabilities
              </>,
              <>
                <strong className="block">Diagnostics</strong>
                Failure rate and ordinal consensus
              </>,
              <>
                <strong className="block">Construct inference</strong>
                Exact scale-score distributions and distributional ANOVA
              </>,
            ]}
          />
        </Split>
      </Slide>

      {/* Backup 9: behavioral foundation */}
      <Slide id="backup-foundation" border>
        <Kicker>
          Behavioral foundation (<em>JECR</em> 2026, <em>JRIM</em> 2026)
        </Kicker>
        <Heading>
          <span className={KEY}>Prosocial messaging</span> and financial
          incentives in online product reviews
        </Heading>
        <div className="grid w-full gap-8 md:grid-cols-2">
          {[
            <>
              <strong className="block">Social Exchange Theory</strong>
              &ldquo;Help the company&rdquo; versus &ldquo;help other
              customers&rdquo; (<em>JECR</em> 2026)
            </>,
            <>
              <strong className="block">Self-Determination Theory</strong>
              Performance-contingent incentives (<em>JRIM</em> 2026)
            </>,
          ].map((t, i) => (
            <Ruled key={i}>
              <p className={BODY}>{t}</p>
            </Ruled>
          ))}
        </div>
      </Slide>
    </Deck>
  );
}
