"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion, Statement } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { CashFlowBridge, Scorecard, SynthesisMatrix } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const THREE = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-3";
const STACK = "grid content-start gap-4";
const SIDE = "grid w-full items-start gap-x-12 gap-y-6 lg:grid-cols-[5fr_6fr]";
const STATEMENT = "!max-w-[46ch] !text-[clamp(1.35rem,2.1vw,1.8rem)]";

function PartSlide({ id, n, title, lines }: { id: string; n: number; title: string; lines: React.ReactNode[] }) {
  return (
    <Slide id={id} border className="!py-8">
      <PartHead n={n} title={title} />
      <div className="mt-7 grid w-full max-w-[64rem] gap-6">
        {lines.map((l, i) => (
          <Ruled key={i}><p className={BIG}>{l}</p></Ruled>
        ))}
      </div>
    </Slide>
  );
}

function NumberedGrid({ items, cols = "md:grid-cols-2" }: { items: React.ReactNode[]; cols?: string }) {
  return (
    <ol className={`grid w-full gap-x-10 gap-y-6 ${cols} ${LARGE}`}>
      {items.map((line, i) => (
        <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
      ))}
    </ol>
  );
}

/** A plain grid of ruled sentences. */
function RuledGrid({ items, cols = "md:grid-cols-2", large = false }: { items: React.ReactNode[]; cols?: string; large?: boolean }) {
  return (
    <div className={`grid w-full items-start gap-x-10 gap-y-4 ${cols} ${large ? LARGE : ""}`}>
      {items.map((line, i) => (
        <Ruled key={i}><P>{line}</P></Ruled>
      ))}
    </div>
  );
}

/** An inline stacked fraction. */
function Frac({ num, den }: { num: React.ReactNode; den: React.ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex flex-col items-center align-middle text-[0.86em] leading-[1.15]">
      <span className="px-1">{num}</span>
      <span className="self-stretch border-t border-current px-1 text-center">{den}</span>
    </span>
  );
}

export default function Week12Page() {
  return (
    <SlideDeck label="Week 12">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 12: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Marketing-Finance Interface, Strategic Audits, and Capstone Synthesis</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Marketing earns enduring influence in the C-suite and capital markets when it translates market-based assets into faster, larger, safer cash flows and governs execution through rigorous strategic audits.
        </p>
      </Slide>

      <Slide id="closing-the-credibility-gap-between-marketing-and-finance" border className="!py-8">
        <SlideHeading>Closing the Credibility Gap Between Marketing and Finance</SlideHeading>
        <p className={`${BIG} max-w-[70ch]`}>Inside many corporations, Chief Marketing Officers experience the shortest average executive tenure in the C-suite because marketing requests get viewed by the CFO and board as discretionary expenses rather than capital investments.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>That <Term>credibility gap</Term> arises whenever marketers report tactical activity metrics (impressions, likes, award-winning creatives, raw awareness) while corporate finance allocates capital based on discounted free cash flows, return on invested capital (ROIC), and earnings volatility.</P></Ruled>
          <Ruled><P>Closing the marketing-finance gap does not mean turning marketers into short-term cost cutters. It means speaking the rigorous financial language that proves how customer and brand assets drive <Term>enterprise valuation</Term>.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[68ch]`}>This final capstone week connects the entire twelve-week curriculum directly to shareholder value, strategic dashboards, comprehensive marketing audits, and organizational execution.</p>
      </Slide>

      <Slide id="how-market-based-assets-drive-shareholder-value" border className="!py-6" exercise={exercise["how-market-based-assets-drive-shareholder-value"]}>
        <SlideHeading className="!mb-5">How Market-Based Assets Drive Shareholder Value</SlideHeading>
        <Ruled className="w-full"><P className="!max-w-[90ch]">Following Srivastava, Shervani, and Fahey, <Term>market-based assets</Term> increase discounted enterprise value through four specific cash-flow mechanisms.</P></Ruled>
        <Plate className="mx-auto my-5 max-w-[52rem]"><CashFlowBridge /></Plate>
        <RuledGrid
          cols="md:grid-cols-2 lg:grid-cols-4"
          items={[
            "First, strong brand trust and channel access accelerate cash flows by speeding up customer trial, B2B sales cycles, and innovation adoption.",
            "Second, differentiated positioning, price premiums, cross-sell expansion, and organic referrals enhance net cash-flow levels per period.",
            "Third, high customer retention and switching barriers reduce cash-flow volatility and vulnerability, lowering systematic risk and cost of capital.",
            "Fourth, a growing, loyal installed base expands the long-run residual value that accounts for most of a firm's equity valuation.",
          ]}
        />
      </Slide>

      <PartSlide
        id="part-1-financial-metrics-and-executive-marketing-dashboards"
        n={1}
        title="Financial Metrics and Executive Marketing Dashboards"
        lines={[
          "Relying solely on quarterly accounting profit encourages value-destroying shortcuts (slashing R&D, raising renewal prices aggressively on trapped users, cutting service quality), whereas relying solely on soft attitudinal surveys excuses unprofitable spending.",
          "Balanced strategic dashboards link leading market health indicators to lagging financial value metrics.",
        ]}
      />

      <Slide id="lagging-financial-metrics-marketing-roi-eva-and-tobins-q" border className="!py-8" exercise={exercise["lagging-financial-metrics-marketing-roi-eva-and-tobins-q"]}>
        <SlideHeading>Lagging Financial Metrics: Marketing ROI, EVA, and Tobin&apos;s q</SlideHeading>
        <p className={`${BIG} max-w-[72ch]`}>
          <Term>Incremental Marketing ROI</Term> equals{" "}
          <Frac num="Incremental Gross Margin − Marketing Investment" den="Marketing Investment" />, where incremental margin must be measured causally above baseline sales rather than claiming total sales revenue!
        </p>
        <div className={`mt-9 ${THREE} ${LARGE}`}>
          <Ruled><P>Maximizing percentage ROI alone is a strategic trap: a tiny $10,000 email to loyal buyers might yield a 900 percent ROI while leaving $50 million in profitable 40-percent-ROI growth investments unfunded. Firms maximize total Net Present Value (or Economic Value Added above cost of capital), not average percentage ROI.</P></Ruled>
          <Ruled><P><Term>Economic Value Added (EVA)</Term> equals Net Operating Profit After Tax minus a capital charge on invested assets, penalizing managers who tie up excessive working capital in slow-moving SKU inventory or overdue B2B receivables.</P></Ruled>
          <Ruled><P><Term>Tobin&apos;s <i>q</i></Term> (the ratio of a firm&apos;s stock-market enterprise value to the replacement cost of its tangible assets) captures the forward-looking intangible value that investors assign to brand equity, customer equity, and innovation pipelines.</P></Ruled>
        </div>
      </Slide>

      <Slide id="designing-a-leading-plus-lagging-strategic-marketing-scorecard" border className="!py-6">
        <SlideHeading className="!mb-5">Designing a Leading-Plus-Lagging Strategic Marketing Scorecard</SlideHeading>
        <Ruled className="w-full"><P className="!max-w-[90ch]">Effective board-level marketing dashboards limit clutter to eight to twelve high-signal metrics spanning both time horizons.</P></Ruled>
        <Plate className="mx-auto my-5 max-w-[52rem]"><Scorecard /></Plate>
        <RuledGrid
          items={[
            <><Term>Lagging financial indicators</Term> verify current harvest health: organic revenue growth, pocket gross margin, CAC payback months, and net dollar retention.</>,
            <><Term>Leading asset indicators</Term> warn leadership twelve months before financial trouble hits the income statement: early-cohort 60-day retention, relative price premium versus private labels, win rate in contested B2B deals, verified review velocity, and brand shortlist share in human and AI-agent audits.</>,
          ]}
        />
      </Slide>

      <Slide id="accounting-pitfalls-that-penalize-strategic-marketing" border className="!py-8">
        <SlideHeading>Accounting Pitfalls That Penalize Strategic Marketing</SlideHeading>
        <Ruled className="w-full"><p className={`${BIG} max-w-[70ch]`}>Under standard GAAP and IFRS accounting rules, building a $50 million physical factory is capitalized on the balance sheet and depreciated gradually over twenty years, whereas investing $50 million to build enduring brand equity or acquire long-lived subscribers is expensed 100 percent immediately against this year&apos;s income statement!</p></Ruled>
        <Statement className={`mt-10 ${STATEMENT}`}>Unless the CMO educates the board and investors using cohort CLV tables and multi-year brand-asset tracking, quarterly earnings accounting systematically biases firms toward underinvesting in intangible market-based assets.</Statement>
      </Slide>

      <PartSlide
        id="part-2-conducting-a-comprehensive-marketing-strategy-audit"
        n={2}
        title="Conducting a Comprehensive Marketing Strategy Audit"
        lines={[
          "Periodic external shocks, leadership transitions, or creeping stagnation require stepping back to audit the entire marketing strategy systematically from top to bottom.",
          <>A <Term>marketing strategy audit</Term> is an independent, comprehensive, evidence-based examination of a firm&apos;s environment, objectives, strategies, assets, and execution systems.</>,
        ]}
      />

      <Slide id="six-diagnostic-pillars-of-the-marketing-strategy-audit" border className="!py-8" exercise={exercise["six-diagnostic-pillars-of-the-marketing-strategy-audit"]}>
        <SlideHeading>Six Diagnostic Pillars of the Marketing Strategy Audit</SlideHeading>
        <RuledGrid
          cols="md:grid-cols-2 lg:grid-cols-3"
          large
          items={[
            <><Term>Pillar 1 (Macro and Competitive Environment Audit):</Term> Have regulatory, technological, demographic, or AI-intermediation shifts invalidated the assumptions under which our current strategy was built?</>,
            <><Term>Pillar 2 (Heterogeneity and Positioning Audit):</Term> Are we targeting segments where we hold genuine capability fit, and does target customer perception (and AI shortlist representation) match our intended points of differentiation?</>,
            <><Term>Pillar 3 (Customer Dynamics and Portfolio Audit):</Term> What do cohort retention curves and customer profitability whale curves reveal about hidden churn or loss-making accounts?</>,
            <><Term>Pillar 4 (Asset and Lever Coherence Audit):</Term> Do brand architecture, innovation pipeline horizons, EVC pricing fences, omnichannel incentives, and B2B buying-center coverage reinforce one another or work at cross-purposes?</>,
            <><Term>Pillar 5 (Resource Allocation Audit):</Term> Where is budget trapped by historical inertia below S-curve thresholds or over-allocated to non-incremental last-click channels?</>,
            <><Term>Pillar 6 (Algorithmic and Ethical Governance Audit):</Term> Are dynamic pricing rules, privacy consent flows, sustainability claims, and agentic channel interfaces compliant, fair, and statistically audited (Wadi &amp; Fredette, 2025)?</>,
          ]}
        />
      </Slide>

      <Slide id="defending-strategic-recommendations-under-executive-scrutiny" border className="!py-8" exercise={exercise["defending-strategic-recommendations-under-executive-scrutiny"]}>
        <SlideHeading>Defending Strategic Recommendations Under Executive Scrutiny</SlideHeading>
        <p className={`${BIG} mb-9 max-w-[68ch]`}>Weak executive presentations list twenty disconnected tactical ideas without sizing required investment, resource trade-offs, or competitor retaliation.</p>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-4"
          items={[
            <>A rigorous strategic defense begins with <Term>root-cause diagnosis</Term> backed by 5Cs and unit-economic evidence, separating core problems from surface symptoms.</>,
            <>Next, it compares two or three genuinely distinct, <Term>mutually exclusive strategic options</Term>, including a realistic prune or focused-baseline alternative.</>,
            <>It then <Term>commits decisively</Term> to one path, specifying explicitly what the firm will stop funding in order to resource the chosen strategy.</>,
            <>Finally, it details a <Term>staged roadmap</Term>, pro-forma cash-flow economics, leading KPI gates, and contingencies against anticipated rival counter-moves.</>,
          ]}
        />
      </Slide>

      <Slide id="quantifying-pro-forma-unit-economics-in-case-recommendations" border className="!py-8">
        <SlideHeading>Quantifying Pro-Forma Unit Economics in Case Recommendations</SlideHeading>
        <p className={`${BIG} mb-9 max-w-[64ch]`}>Every strategic proposal in a boardroom or capstone case must survive basic <Term>pro-forma unit-economic</Term> arithmetic.</p>
        <NumberedGrid
          cols="md:grid-cols-3"
          items={[
            "Start from realistic bottom-up addressable segment volume rather than top-down percentages of multi-billion-dollar global industry totals.",
            "Specify net realized pocket price, variable product and fulfillment cost, upfront customer acquisition cost, cohort retention rate, and fixed program outlay.",
            <>Compute <Term>break-even adoption volume</Term> and <Term>payback horizon</Term> under both baseline and conservative stress scenarios to prove financial resilience.</>,
          ]}
        />
      </Slide>

      <Slide id="discussion-presenting-a-turnaround-plan-to-an-activist-pressured-board" border className="!py-8">
        <SlideHeading>Discussion: Presenting a Turnaround Plan to an Activist-Pressured Board</SlideHeading>
        <Discussion
          scenario={"A publicly traded Canadian specialty-food company ($450M revenue, 14 brands acquired over a decade) faces an activist investor demanding an immediate 40 percent cut to marketing and R&D spend to lift next year's EBITDA margin from 11 percent to 16 percent. Cohort data show 3 flagship brands earn 85 percent of profits with strong pricing power, 7 tail brands lose money, and trade promotions consume 22 percent of gross sales with weak scan-through."}
          question={"Draft a balanced strategic counter-proposal to the board that unlocks immediate margin expansion through portfolio pruning and trade-promotion discipline while protecting and redeploying high-return brand and innovation investments."}
        />
      </Slide>

      <PartSlide
        id="part-3-organizational-capabilities-and-strategy-execution"
        n={3}
        title="Organizational Capabilities and Strategy Execution"
        lines={[
          "A brilliant strategic plan on paper fails completely if organizational silos, legacy incentives, and capability gaps block execution on Monday morning.",
          "Structure, talent, data plumbing, and incentives must follow strategy.",
        ]}
      />

      <Slide id="overcoming-functional-silos-and-misaligned-departmental-incentives" border className="!py-8">
        <SlideHeading>Overcoming Functional Silos and Misaligned Departmental Incentives</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Execution breakdowns frequently trace back to conflicting departmental KPIs across marketing, sales, manufacturing, procurement, and finance.</P></Ruled>
            <Ruled><P>Rewarding marketing on raw leads, sales on gross bookings, and factories on long standardized runs pits departments against one another.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Cross-functional customer-segment pods</Term> align product, marketing, pricing, channel, and finance leaders around shared contribution margin and cohort CLV.</P></Ruled>
            <Ruled><P>Executive compensation tied to multi-year customer equity and organic profit growth reinforces collaborative trade-offs.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="building-dynamic-marketing-capabilities-in-the-ai-era" border className="!py-8">
        <SlideHeading>Building Dynamic Marketing Capabilities in the AI Era</SlideHeading>
        <div className={SIDE}>
          <p className={BIG}><Term>Dynamic capabilities</Term> represent an organization&apos;s capacity to sense market shifts early, seize opportunities rapidly, and reconfigure legacy assets cleanly.</p>
          <div className={`${STACK} ${LARGE}`}>
            <Ruled><P>Modern marketing teams pair human strategic judgment in positioning, creative empathy, and negotiation with automated experimentation and econometric tooling.</P></Ruled>
            <Ruled><P>Over-automating customer touchpoints without human strategic oversight degrades differentiation into generic industry sameness.</P></Ruled>
            <Ruled><P>Investing in analytical literacy across brand and commercial managers ensures insights translate directly into faster front-line decisions.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="governing-marketing-data-experimentation-and-ai-responsibly" border className="!py-8">
        <SlideHeading>Governing Marketing Data, Experimentation, and AI Responsibly</SlideHeading>
        <RuledGrid
          large
          items={[
            <>As marketing organizations deploy predictive churn scoring, dynamic pricing, and generative assistants, <Term>algorithmic governance</Term> becomes a C-suite duty.</>,
            "Unaudited customer models risk privacy violations, demographic fairness disparities, deceptive claims, or brand-damaging hallucinations.",
            <>Responsible marketing governance establishes clear <Term>consent lineage</Term>, pre-deployment behavioral audits, hard pricing guardrails, and human escalation paths.</>,
            "Treating customer trust and regulatory compliance as non-negotiable asset protections preserves long-term enterprise value.",
          ]}
        />
      </Slide>

      <PartSlide
        id="part-4-capstone-synthesis-the-four-first-principles-across-human-and-agentic-markets"
        n={4}
        title="Capstone Synthesis: The Four First Principles Across Human and Agentic Markets"
        lines={[
          "Stepping back across all twelve weeks, every tool, framework, and empirical insight in this course forms a single unified architecture.",
          "Reviewing how each First Principle operates across both human buyers and delegated AI agents consolidates your strategic toolkit.",
        ]}
      />

      <Slide id="unified-capstone-synthesis-matrix" border className="!py-6" exercise={exercise["unified-capstone-synthesis-matrix"]}>
        <SlideHeading className="!mb-5">Unified Capstone Synthesis Matrix</SlideHeading>
        <RuledGrid
          items={[
            <><Term>Principle 1 (All Customers Differ)</Term> connects needs-based STP, EVC price fences, and B2B buying-center mapping with dual human-and-agent positioning proof points.</>,
            <><Term>Principle 2 (All Customers Change)</Term> connects AER lifecycle strategy, cohort CLV, customer equity, and whale-curve pruning with tenure moats resilient to AI renewal agents.</>,
            <><Term>Principle 3 (All Competitors React)</Term> connects five-forces profit pools, VRIO isolating mechanisms, and game theory with brand, review, network, service, and B2A channel moats.</>,
            <><Term>Principle 4 (All Resources Are Limited)</Term> connects marginal return equalization, S-curve focus, MMM plus geo-lift causal tests, and CAGE global scope with shareholder cash flows.</>,
          ]}
        />
        <Plate className="mx-auto mt-5 max-w-[52rem]"><SynthesisMatrix /></Plate>
      </Slide>

      <Slide id="diagnosing-classic-strategic-traps-across-the-twelve-weeks" border className="!py-8">
        <SlideHeading>Diagnosing Classic Strategic Traps Across the Twelve Weeks</SlideHeading>
        <p className={`${BIG} mb-9 max-w-[64ch]`}>Across industries, recurring strategic failures map directly onto violations of the four first principles.</p>
        <NumberedGrid
          items={[
            "Designing compromise offerings for the average customer or chasing negative-margin accounts violates Principle 1.",
            "Relying on passive renewal sludge while ignoring early cohort churn violates Principle 2.",
            "Cutting flagship prices blindly or launching undifferentiated thin wrappers under the assumption of passive rivals violates Principle 3.",
            "Spreading budgets thinly across political silos or mistaking last-click attribution credit for incremental lift violates Principle 4.",
          ]}
        />
      </Slide>

      <Slide id="enduring-strategic-truths-versus-changing-technological-interfaces" border className="!py-8">
        <SlideHeading>Enduring Strategic Truths Versus Changing Technological Interfaces</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <Ruled><P>Over the past century, commercial interfaces shifted from print catalogs and television networks to web browsers, mobile apps, and autonomous AI agents.</P></Ruled>
          <Ruled><P>Each technological wave reshapes search costs, channel gatekeepers, and execution tactics, rewarding adaptable organizations and penalizing complacency.</P></Ruled>
        </div>
        <Statement className={`mt-10 ${STATEMENT}`}>Yet the underlying economic laws of strategy endure: sustainable profit requires solving real segment needs, building inimitable isolating mechanisms, and allocating scarce capital rigorously.</Statement>
        <p className={`${BIG} mt-8 max-w-[64ch]`}>Mastering first-principles reasoning equips strategists for technological shifts that have not yet been invented.</p>
      </Slide>

      <PartSlide
        id="part-5-career-readiness-for-strategic-marketing-leadership"
        n={5}
        title="Career Readiness for Strategic Marketing Leadership"
        lines={[
          "Graduating into brand management, product marketing, management consulting, B2B growth leadership, or entrepreneurship requires bridging analytical rigor with persuasive executive communication.",
          "Strong strategists combine quantitative fluency, behavioral insight, and intellectual honesty.",
        ]}
      />

      <Slide id="habits-of-effective-marketing-strategists" border className="!py-8" exercise={exercise["habits-of-effective-marketing-strategists"]}>
        <SlideHeading>Habits of Effective Marketing Strategists</SlideHeading>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-4"
          items={[
            "Start every problem with the customer segment and unit economics before debating creative executions or promotional tactics.",
            "Assume competitors are observant and rational, asking how the strongest rival will counter within six months and what barrier protects your return.",
            "Insist on causal experimental or econometric evidence over vanity impressions and verify synthetic AI analyses against real customer behavior.",
            "Lead with explicit resource trade-offs and ethical integrity, protecting long-term brand trust over short-term dark patterns.",
          ]}
        />
      </Slide>

      <Slide id="communicating-strategy-to-non-marketing-executives" border className="!py-8">
        <SlideHeading>Communicating Strategy to Non-Marketing Executives</SlideHeading>
        <p className={`${BIG} max-w-[68ch]`}>Board directors, CEOs, CFOs, and chief engineers rarely persuade through marketing buzzwords such as &quot;synergistic omnichannel engagement.&quot;</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Translate positioning, brand, and retention proposals directly into customer acquisition payback, price realization, churn reduction, and competitive risk mitigation.</P></Ruled>
          <Ruled><P>Acknowledge uncertainties candidly and propose <Term>staged pilot milestones</Term> that bound downside capital exposure before scaling full-market rollouts.</P></Ruled>
        </div>
        <Statement className={`mt-10 ${STATEMENT}`}>Crisp, numbers-backed storytelling turns marketing from a contested cost center into the primary architect of organic corporate growth.</Statement>
      </Slide>

      <Slide id="continuing-evolution-of-the-marketing-strategist" border className="!py-8">
        <SlideHeading>Continuing Evolution of the Marketing Strategist</SlideHeading>
        <p className={`${BIG} mb-9 max-w-[64ch]`}>Career trajectories in marketing strategy increasingly reward professionals who bridge three domains that rarely sit in the same person.</p>
        <div className={`${THREE} ${LARGE}`}>
          <Ruled><P><Term>Deep behavioral understanding</Term> explains how real people perceive value, form habits, trust brands, and navigate organizational risk.</P></Ruled>
          <Ruled><P><Term>Quantitative and financial fluency</Term> connects cohort dynamics, causal lift experiments, and pricing mechanics to enterprise cash flows.</P></Ruled>
          <Ruled><P><Term>Technological literacy</Term> enables leaders to harness AI tools and agent-mediated channels thoughtfully without surrendering strategic judgment.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-capstone-synthesis-challenge" border className="!py-8">
        <SlideHeading>Discussion: Capstone Synthesis Challenge</SlideHeading>
        <Discussion
          scenario={"Choose one industry undergoing rapid transformation today (such as retail banking, grocery retailing, enterprise SaaS, higher education, or personal healthcare)."}
          question={"Looking five years ahead as both human digital channels and autonomous AI agents mature, identify: (1) which traditional incumbent moats in that industry are eroding fastest, (2) which market-based assets will become more valuable, and (3) where you would place your top three resource-allocation bets as incoming Chief Marketing Officer."}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Market-based assets drive shareholder value by accelerating cash flows, widening net margins, lowering cash-flow volatility and risk, and expanding long-term residual value.",
            "Executive scorecards pair lagging financial outcomes (incremental NPV, EVA, pocket margin, CAC payback) with leading customer, brand, reputation, and agentic shortlist health metrics, overcoming GAAP/IFRS intangible-expensing bias.",
            "A six-pillar marketing strategy audit diagnoses environmental shifts, STP fit, cohort profitability, lever coherence, budget inertia, and algorithmic/ethical compliance systematically.",
            "Persuasive strategic defenses compare mutually exclusive alternatives, commit to explicit resource trade-offs (what to stop doing), quantify unit economics, and pre-plan for rival counter-moves.",
            "Cross-functional alignment around customer-segment P&Ls and cohort CLV overcomes organizational silos between marketing, sales, operations, and finance.",
            "Across human and agent-mediated markets alike, enduring advantage belongs to firms that master the four first principles: customers differ, customers change, competitors react, and resources are limited.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
