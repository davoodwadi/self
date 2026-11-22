"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { AerPipeline, ClvLab, CohortTable, LoyaltyDesigns, RenewalTimelines, WhaleCurve } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const STACK = "grid content-start gap-4";
const FIGURE_SPLIT = "grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12";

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

/** A variable from the CLV formula, set in italic. */
const V = ({ c }: { c: string }) => <i>{c}</i>;

/** An inline stacked fraction. */
function Frac({ num, den }: { num: React.ReactNode; den: React.ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex flex-col items-center align-middle text-[0.86em] leading-[1.15]">
      <span className="px-1">{num}</span>
      <span className="border-t border-current px-1">{den}</span>
    </span>
  );
}

export default function Week3Page() {
  return (
    <SlideDeck label="Week 3">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 3: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Customer Dynamics, Lifecycle Strategy, and Customer Equity</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Because customers evolve over time, sustainable growth comes from managing acquisition, expansion, and retention to maximize customer lifetime value and firm-wide customer equity.
        </p>
      </Slide>

      <Slide id="static-snapshots-versus-dynamic-customer-trajectories" border className="!py-8">
        <SlideHeading>Static Snapshots Versus Dynamic Customer Trajectories</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none"><Term>Principle 2</Term> of marketing strategy states that all customers change in their needs, expertise, switching behavior, and profitability over time.</P></Ruled>
          <div className={TWO}>
            <Ruled><P>Week 2 treated segmentation as a cross-sectional snapshot at a single moment, yet today&apos;s entry-level buyer may become tomorrow&apos;s highest-margin enterprise account or next quarter&apos;s defector.</P></Ruled>
            <Ruled><P>A firm that evaluates marketing solely on single-period product margins underinvests in onboarding and retention while overspending on low-loyalty promotional switchers.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none"><Term>Dynamic marketing strategy</Term> tracks individual customer cohorts across time, managing transitions from first trial to multi-product adoption, advocacy, and eventual churn risk.</P></Ruled>
        </div>
      </Slide>

      <Slide id="sources-of-customer-dynamics" border className="!py-8" exercise={exercise["sources-of-customer-dynamics"]}>
        <SlideHeading>Sources of Customer Dynamics</SlideHeading>
        <ol className={`grid w-full gap-x-10 gap-y-6 md:grid-cols-2 ${LARGE}`}>
          {[
            <><Term>Seminal life events</Term> (graduating university, buying a first home, becoming a parent, retiring, or scaling a startup past 100 employees) abruptly shift category needs and brand preferences.</>,
            <><Term>Category learning effects</Term> occur as novice buyers gain expertise through usage: a first-time cloud software buyer needs guided templates and hand-holding, whereas an experienced team demands raw API flexibility and lower unit pricing.</>,
            <><Term>Product lifecycle maturation</Term> changes the mix of incoming buyers from risk-tolerant enthusiasts to pragmatic, price-conscious mainstream adopters.</>,
            <><Term>Macro-environmental shocks</Term> (remote work adoption, inflation spikes, or new AI productivity tools) permanently reset baseline expectations across entire customer cohorts.</>,
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <PartSlide
        id="part-1-the-aer-framework-and-customer-lifetime-value"
        n={1}
        title="The AER Framework and Customer Lifetime Value"
        lines={[
          <>Dynamic customer strategy decomposes growth into three sequential stages: Acquisition, Expansion, and Retention (the <Term>AER framework</Term>).</>,
          <><Term>Customer Lifetime Value (CLV)</Term> provides the financial metric that unifies decisions across all three stages.</>,
        ]}
      />

      <Slide id="acquisition-expansion-and-retention-trade-offs" border className="!py-6">
        <SlideHeading className="!mb-5">Acquisition, Expansion, and Retention <span className="whitespace-nowrap">Trade-Offs</span></SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-3">
          <Ruled><P><Term>Acquisition</Term> brings new buyers into the firm&apos;s franchise through awareness building, trial incentives, sales outreach, and onboarding.</P></Ruled>
          <Ruled><P><Term>Expansion</Term> increases revenue and margin per existing customer through cross-selling adjacent categories, upselling to premium tiers, and increasing usage frequency.</P></Ruled>
          <Ruled><P><Term>Retention</Term> extends the duration of the relationship by preventing defection to competitors or category abandonment.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[56rem]"><AerPipeline /></Plate>
        <Ruled className="w-full"><P className="!max-w-none">Because acquisition typically requires substantial upfront investment before a customer generates positive cumulative cash flow, high early churn destroys return on acquisition spend.</P></Ruled>
      </Slide>

      <Slide id="formulating-and-calculating-customer-lifetime-value" border className="!py-6" exercise={exercise["formulating-and-calculating-customer-lifetime-value"]}>
        <SlideHeading className="!mb-5">Formulating and Calculating Customer Lifetime Value</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Customer Lifetime Value (CLV)</Term> is the present value of all future net cash flows (gross margin minus ongoing retention and service costs) attributed to a customer relationship, net of initial acquisition cost.</P></Ruled>
            <Ruled><P>Under constant annual margin <V c="m" />, annual retention rate <V c="r" />, and discount rate <V c="d" /> (with retention occurring at year-end), infinite-horizon CLV before acquisition cost equals <span className="whitespace-nowrap"><V c="m" /> × <Frac num={<V c="r" />} den={<>1 + <V c="d" /> − <V c="r" /></>} /></span>, from which customer acquisition cost (CAC) is subtracted.</P></Ruled>
            <Ruled><P>Notice the nonlinear retention multiplier: at a 10 percent discount rate, raising annual retention from 70 percent to 85 percent increases the margin multiplier from 1.75× to 3.40×, nearly doubling lifetime value.</P></Ruled>
            <Ruled><P>CLV sets an objective economic ceiling on customer acquisition cost and quantifies the exact financial return of a one-percentage-point reduction in churn.</P></Ruled>
          </div>
          <Plate><ClvLab /></Plate>
        </div>
      </Slide>

      <Slide id="customer-equity-and-firm-valuation" border className="!py-8">
        <SlideHeading>Customer Equity and Firm Valuation</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}><Term>Customer equity</Term> is the sum of the discounted lifetime values of all current and future customer cohorts of the firm.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Viewing the firm through customer equity bridges marketing decisions directly to corporate finance and discounted cash-flow equity valuation.</P></Ruled>
          <Ruled><P>Subscription, SaaS, telecommunications, and financial-services firms routinely disclose cohort retention, CAC payback, and net dollar retention to public-market investors for this reason.</P></Ruled>
          <Ruled><P>Even in non-contractual retail settings where buyers do not formally cancel, probabilistic models (&quot;buy-till-you-die&quot; frameworks) estimate latent activity and expected future transactions from recency and frequency records.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-2-switching-costs-loyalty-programs-and-churn-management"
        n={2}
        title="Switching Costs, Loyalty Programs, and Churn Management"
        lines={[
          "Retaining profitable customers requires understanding why customers stay: whether out of genuine attitudinal preference or out of structural barriers to switching.",
          "Confusing trapped customers with loyal advocates leaves incumbents exposed when technological change lowers switching barriers.",
        ]}
      />

      <Slide id="procedural-financial-and-relational-switching-costs" border className="!py-8" exercise={exercise["procedural-financial-and-relational-switching-costs"]}>
        <SlideHeading>Procedural, Financial, and Relational Switching Costs</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P><Term>Procedural switching costs</Term> involve the time, learning effort, data migration risk, and workflow disruption required to adopt a rival product (such as retraining staff on a new ERP or CAD platform).</P></Ruled>
          <Ruled><P><Term>Financial switching costs</Term> involve explicit monetary losses upon exit, including early termination fees, forfeited loyalty points, non-refundable hardware investments, or lost volume discounts.</P></Ruled>
          <Ruled><P><Term>Relational switching costs</Term> stem from personal trust, shared history, and psychological comfort with an advisor, account team, or brand community.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Positive switching barriers earned through deep workflow integration, personalized configuration, and trusted service endure far longer than punitive exit penalties, which breed resentment and regulatory scrutiny.</p>
      </Slide>

      <Slide id="designing-profitable-loyalty-programs" border className="!py-6" exercise={exercise["designing-profitable-loyalty-programs"]}>
        <SlideHeading className="!mb-5">Designing Profitable Loyalty Programs</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Many retail loyalty programs destroy profit by handing flat 5 percent rebates predominantly to heavy buyers who would have purchased anyway.</P></Ruled>
          <Ruled><P>Strategically sound loyalty architectures use <Term>tiered thresholds</Term> (Silver, Gold, Platinum) to create <Term>goal-gradient motivation</Term>, encouraging multi-brand shoppers to consolidate share of wallet with the firm.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[56rem]"><LoyaltyDesigns /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Offering non-monetary experiential perks or excess-capacity upgrades (priority boarding, early access, dedicated support lines) delivers high perceived customer value at low marginal cost to the firm.</P></Ruled>
          <Ruled><P>Equally important, transaction data captured through loyalty identification fuels personalized expansion and early churn-risk detection.</P></Ruled>
        </div>
      </Slide>

      <Slide id="proactive-churn-intervention-versus-reactive-win-back" border className="!py-8">
        <SlideHeading>Proactive Churn Intervention Versus Reactive Win-Back</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>A common mistake in churn management is sending blanket $50 retention discounts to every customer whose predictive churn score is high.</P></Ruled>
            <Ruled><P>Controlled retention experiments show that contacting satisfied sleepers can inadvertently remind them to cancel, while offering discounts to price-insensitive buyers wastes margin.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Strategic retention</Term> targets customers based on incremental lift and remaining CLV: intervening only where outreach materially increases survival probability among profitable accounts.</P></Ruled>
            <Ruled><P>For departed customers, <Term>win-back campaigns</Term> succeed best when they address the specific failure mode that triggered defection (service outage, missing feature, or billing dispute) rather than relying solely on temporary price cuts.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="discussion-fixing-leaky-unit-economics-at-a-meal-kit-subscription-firm" border className="!py-8">
        <SlideHeading>Discussion: Fixing Leaky Unit Economics at a Meal-Kit Subscription Firm</SlideHeading>
        <Discussion
          scenario={"A subscription meal-kit company spends $140 in paid social ads and introductory discounts to acquire each household. Average weekly contribution margin is $18, but 55 percent of new subscribers cancel before Week 6 and 80 percent cancel within six months."}
          question={"Should management focus first on cutting acquisition cost, raising box prices, redesigning onboarding flexibility in Weeks 1 through 4, or adding cancellation penalties? Justify your priority using CLV mechanics."}
        />
      </Slide>

      <PartSlide
        id="part-3-customer-portfolio-management-and-whale-curves"
        n={3}
        title="Customer Portfolio Management and Whale Curves"
        lines={[
          "Not every long-tenured or high-revenue customer adds economic value to the firm.",
          <><Term>Activity-based costing</Term> across customer portfolios consistently reveals stark profitability skews hidden by top-line revenue metrics.</>,
        ]}
      />

      <Slide id="the-whale-curve-of-cumulative-customer-profitability" border className="!py-6" exercise={exercise["the-whale-curve-of-cumulative-customer-profitability"]}>
        <SlideHeading className="!mb-5">The Whale Curve of Cumulative Customer Profitability</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <Plate><WhaleCurve /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P>When a firm ranks its customers from highest to lowest net operating profit, the top 20 percent of accounts frequently generate 130 to 180 percent of final firm profits.</P></Ruled>
            <Ruled><P>The middle 50 to 60 percent of customers roughly break even or contribute modest positive margin.</P></Ruled>
            <Ruled><P>The bottom 15 to 20 percent of accounts actively erode 30 to 80 percent of total profits through excessive returns, custom engineering requests, late payments, small unbundled orders, and heavy support usage.</P></Ruled>
            <Ruled><P>Revenue-based sales commissions worsen this distortion whenever reps win large enterprise accounts by promising unpriced custom service levels.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="repricing-restructuring-or-firing-unprofitable-accounts" border className="!py-8">
        <SlideHeading>Repricing, Restructuring, or Firing Unprofitable Accounts</SlideHeading>
        <ol className="grid w-full gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            "Management must first separate newly acquired growth accounts (temporarily negative due to upfront CAC) from chronically unprofitable accounts.",
            "High-cost-to-serve buyers can often be migrated toward lower-cost self-service digital ordering, minimum order quantities, or standard configurations.",
            "Unbundling expedited shipping, dedicated engineering support, and custom modifications into explicit fee menus ensures heavy users pay for the costs they impose.",
            "When a chronic loss-making account refuses repricing and offers no referral or scale benefit, allowing rivals to absorb that volume raises firm profit.",
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P className="!text-[1.12rem]">{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <Slide id="activity-based-costing-for-customer-level-margin" border className="!py-8">
        <SlideHeading>Activity-Based Costing for Customer-Level Margin</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <div className={TWO}>
            <Ruled><P>Standard accounting statements report product gross margin accurately while pooling all fulfillment, sales support, and return expenses into unallocated overhead.</P></Ruled>
            <Ruled><P><Term>Activity-based costing</Term> traces support tickets, split shipments, sales visits, custom invoicing, and product returns directly to individual customer accounts.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Two retail or B2B accounts generating identical gross revenue often differ by thirty margin points once post-sale servicing activities are measured.</P></Ruled>
          <Ruled><P className="!max-w-none">Customer-level cost visibility prevents sales teams from mistaking high-maintenance revenue volume for genuine economic profit.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-4-delegated-repurchase-and-habit-disruption-in-agentic-markets"
        n={4}
        title="Delegated Repurchase and Habit Disruption in Agentic Markets"
        lines={[
          "In consumer packaged goods, insurance, utilities, and software renewals, a large fraction of historical retention rates reflected passive buyer inertia rather than active brand devotion.",
          "Autonomous AI agents fundamentally alter repeat-purchase dynamics by decoupling convenience from vendor lock-in.",
        ]}
      />

      <Slide id="passive-inertia-versus-active-preference-when-ai-agents-replenish" border className="!py-6" exercise={exercise["passive-inertia-versus-active-preference-when-ai-agents-replenish"]}>
        <SlideHeading className="!mb-5">Passive Inertia Versus Active Preference When AI Agents Replenish</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Human buyers often auto-renew insurance policies, cloud subscriptions, or household staples because re-shopping every cycle imposes tedious comparison effort.</P></Ruled>
          <Ruled><P>When buyers delegate replenishment or renewal audits to an AI agent, the marginal effort of re-benchmarking competitors drops near zero.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[54rem]"><RenewalTimelines /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Business models built on low introductory teaser rates followed by quiet renewal price creep suffer sharp churn spikes under automated monitoring.</P></Ruled>
          <Ruled><P>Attitudinal brand preference, workflow integration, and compounding personalization remain durable retention moats against agentic switching.</P></Ruled>
        </div>
      </Slide>

      <Slide id="designing-data-driven-personalization-moats" border className="!py-8">
        <SlideHeading>Designing Data-Driven Personalization Moats</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none">A <Term>compounding personalization moat</Term> exists when historical usage data continuously improves product fit in ways a rival cannot replicate at sign-up.</P></Ruled>
          <div className="grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-3">
            <Ruled><P>Examples include calibrated health coaching algorithms, enterprise automations trained on firm-specific workflows, and predictive B2B inventory replenishment.</P></Ruled>
            <Ruled><P>Unlike punitive exit fees, compounding personalization rewards customer tenure by expanding realized utility with every additional month of usage.</P></Ruled>
            <Ruled><P>Aligning human satisfaction with objective performance gains protects retention under both human and agent-mediated renewal evaluations.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="auditing-subscription-inertia-risk-across-categories" border className="!py-8">
        <SlideHeading>Auditing Subscription Inertia Risk Across Categories</SlideHeading>
        <ol className={`grid w-full gap-x-10 gap-y-6 md:grid-cols-2 ${LARGE}`}>
          {[
            <>Strategists can stress-test retention durability by distinguishing active engaged subscribers from passive &quot;sleeper&quot; accounts paying recurring bills without usage.</>,
            <>High renewal margins earned primarily from unengaged subscribers or opaque cancellation flows represent fragile <Term>inertia rents</Term> rather than true brand equity.</>,
            <>Proactive firms monitor usage depth sixty to ninety days prior to renewal and intervene to restore product value before renewal benchmarking occurs.</>,
            <>Converting passive billing relationships into active high-utility habits insulates customer equity against regulatory &quot;click-to-cancel&quot; mandates and AI switching tools.</>,
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <PartSlide
        id="part-5-aligning-metrics-and-incentives-around-customer-equity"
        n={5}
        title="Aligning Metrics and Incentives Around Customer Equity"
        lines={[
          "Shifting an organization from product-centric volume targets to customer-centric lifecycle management requires changing how performance is measured and rewarded.",
          "What executives track on monthly scorecards dictates how managers allocate scarce budget.",
        ]}
      />

      <Slide id="product-centric-versus-customer-centric-organizations" border className="!py-8" exercise={exercise["product-centric-versus-customer-centric-organizations"]}>
        <SlideHeading>Product-Centric Versus Customer-Centric Organizations</SlideHeading>
        <div className={`grid w-full gap-6 ${LARGE}`}>
          <div className={TWO}>
            <Ruled><P>A <Term>product-centric firm</Term> organizes around product divisions, tracks quarterly unit volume, and rewards managers for pushing single products broadly.</P></Ruled>
            <Ruled><P>A <Term>customer-centric firm</Term> organizes around customer segments, tracks cohort CLV and net revenue retention, and solves evolving multi-product needs over years.</P></Ruled>
          </div>
          <div className={TWO}>
            <Ruled><P>Customer centricity does not mean gratifying every customer request regardless of cost.</P></Ruled>
            <Ruled><P>Instead, it concentrates disproportionate service and innovation investment on segments with the highest long-term lifetime value potential.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="organizational-barriers-to-customer-centricity" border className="!py-8">
        <SlideHeading>Organizational Barriers to Customer Centricity</SlideHeading>
        <ol className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          {[
            "Legacy departmental silos frequently fragment customer ownership across separate acquisition, product-line, and customer-support budgets.",
            "Product managers rewarded solely on single-line revenue resist cross-selling sister products even when a bundle raises enterprise retention.",
            "Fragmented CRM databases prevent front-line service teams from distinguishing high-CLV flagship clients from chronic promotional switchers.",
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Overcoming these barriers requires unified customer identity infrastructure, segment-level P&amp;L accountability, and retention-linked executive compensation.</p>
      </Slide>

      <Slide id="cohort-dashboards-for-strategic-oversight" border className="!py-6">
        <SlideHeading className="!mb-5">Cohort Dashboards for Strategic Oversight</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-3">
          <Ruled><P>Aggregate revenue growth can mask deteriorating business health if rapid new-customer acquisition temporarily hides rising churn among older cohorts.</P></Ruled>
          <Ruled><P><Term>Cohort analysis</Term> separates customers by their acquisition period and tracks retention, expansion margin, and cumulative CAC payback month by month.</P></Ruled>
          <Ruled><P>Inspecting cohort curves side by side immediately reveals whether recent product changes, pricing updates, or new acquisition channels are bringing in higher-value or lower-value relationships.</P></Ruled>
        </div>
        <Plate className="mx-auto mt-5 max-w-[58rem]"><CohortTable /></Plate>
      </Slide>

      <Slide id="discussion-redesigning-auto-renewal-strategy-at-a-consumer-insurance-carrier" border className="!py-8">
        <SlideHeading>Discussion: Redesigning Auto-Renewal Strategy at a Consumer Insurance Carrier</SlideHeading>
        <Discussion
          scenario={"A home and auto insurer earns 90 percent of its operating profit from policyholders in Year 3 and beyond, aided by annual 8 percent renewal price increases that busy households rarely comparison-shop. Industry analysts warn that AI comparison-and-switching assistants are growing rapidly."}
          question={"How should the Chief Marketing Officer redesign pricing progression, multi-policy bundling, claims-free tenure rewards, and customer service tiers over the next three years before inertia-based margins collapse?"}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Because customers evolve across life stages and category experience, strategy must manage dynamic trajectories across acquisition, expansion, and retention (AER).",
            "Customer Lifetime Value (CLV) discounts expected retention-weighted margins net of acquisition cost, providing an objective financial rule for CAC ceilings and retention investments.",
            "Aggregating CLV across current and future cohorts yields customer equity, linking marketing strategy directly to enterprise valuation.",
            "Durable retention rests on positive procedural and relational value (workflow integration, personalization, and tiered rewards) rather than punitive exit traps or blanket discounting.",
            "Customer profitability follows a skewed whale curve, requiring disciplined repricing, cost-to-serve reduction, or pruning of chronic loss-making accounts.",
            "Because autonomous AI agents eliminate the hassle of routine comparison at renewal, firms must replace passive inertia traps with compounding tenure value.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
