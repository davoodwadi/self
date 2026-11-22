"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { AccountMap, FrontierLab, SegmentBridge, SegmentMatrix, TwoEvaluators } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const STACK = "grid content-start gap-4";
const FIGURE_SPLIT = "grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12";

function PartSlide({ n, title, lines }: { n: number; title: string; lines: React.ReactNode[] }) {
  return (
    <Slide id={`part-${n}`} border className="!py-8">
      <PartHead n={n} title={title} />
      <div className="mt-7 grid w-full max-w-[64rem] gap-6">
        {lines.map((l, i) => (
          <Ruled key={i}><p className={BIG}>{l}</p></Ruled>
        ))}
      </div>
    </Slide>
  );
}

export default function Week2Page() {
  return (
    <SlideDeck label="Week 2">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 2: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Managing Customer Heterogeneity and Strategic Positioning</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[54ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Because customers differ in what they value and what they cost to serve, profitable strategy requires disciplined segmentation, selective targeting, and trade-off-driven positioning.
        </p>
      </Slide>

      <Slide id="the-fallacy-of-the-average-customer" border className="!py-8">
        <SlideHeading>The Fallacy of the Average Customer</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <div className={TWO}>
            <Ruled><P><Term>Principle 1</Term> of marketing strategy states that all customers differ across functional requirements, aesthetic tastes, price sensitivity, and service expectations.</P></Ruled>
            <Ruled><P>Designing a single product priced for the mathematical average of a diverse market frequently fails because few actual buyers sit at the mean.</P></Ruled>
            <Ruled><P>Suppose half of commuters want a fast $6 espresso bar near transit and half want a quiet $4 café with spacious seating for remote work.</P></Ruled>
            <Ruled><P>A compromise store charging $5 with cramped tables and moderate speed loses time-pressed commuters to kiosks and remote workers to neighborhood cafés.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Recognizing heterogeneity turns market diversity from an operational nuisance into an opportunity for targeted differentiation.</P></Ruled>
        </div>
      </Slide>

      <Slide id="economic-sources-of-customer-heterogeneity" border className="!py-6" exercise={exercise["economic-sources-of-customer-heterogeneity"]}>
        <SlideHeading className="!mb-5">Economic Sources of Customer Heterogeneity</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <div className="grid content-start gap-3">
            <Ruled><P>Individual constraints create heterogeneity in consumer markets through differences in disposable income, time scarcity, household size, and prior category expertise.</P></Ruled>
            <Ruled><P>Operational contexts create heterogeneity in business markets through differences in production scale, regulatory compliance burden, and downtime risk.</P></Ruled>
            <Ruled><P>Crucially, customers differ not only in <Term>willingness to pay</Term> (the maximum price they accept) but also in <Term>cost to serve</Term> (customization, shipping, technical support, and return rates).</P></Ruled>
            <Ruled><P>Two segments paying the exact same $10,000 annual software fee yield vastly different strategic value if one requires self-service onboarding and the other demands weekly custom engineering.</P></Ruled>
          </div>
          <Plate><AccountMap /></Plate>
        </div>
      </Slide>

      <PartSlide
        n={1}
        title="Strategic Segmentation versus Descriptive Grouping"
        lines={[
          <><Term>Segmentation</Term> divides a heterogeneous market into internally similar, externally distinct groups of buyers who respond differently to marketing offerings.</>,
          "A frequent strategic error is confusing easily observed customer demographics with the underlying needs that actually drive purchase choice.",
        ]}
      />

      <Slide id="needs-based-segmentation-versus-observable-descriptors" border className="!py-6" exercise={exercise["needs-based-segmentation-versus-observable-descriptors"]}>
        <SlideHeading className="!mb-5">Needs-Based Segmentation Versus Observable Descriptors</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>Observable descriptors</Term> classify buyers using readily available variables such as age, income, geography, industry code, or company headcount.</P></Ruled>
          <Ruled><P>While descriptors tell a manager where to reach buyers, they rarely explain why buyers choose one brand over another: two forty-year-old engineers or two fifty-employee firms may want completely opposite product trade-offs.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[42rem]"><SegmentBridge /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>Needs-based segmentation</Term> groups buyers first by the core benefits, problems solved, and price-performance trade-offs they seek.</P></Ruled>
          <Ruled><P>Once needs-based segments are identified through research, the strategist links each segment back to observable descriptors so sales and media teams can target them in practice.</P></Ruled>
        </div>
      </Slide>

      <Slide id="criteria-for-actionable-market-segments" border className="!py-8">
        <SlideHeading>Criteria for Actionable Market Segments</SlideHeading>
        <p className={`${BIG} max-w-[60ch]`}>Not every statistically distinct cluster in a survey dataset constitutes a useful strategic segment.</p>
        <ol className="mt-8 grid w-full gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            <><Term>Identifiability and measurability</Term> require that the firm can estimate the segment&apos;s size, purchasing power, and growth rate using available data.</>,
            <><Term>Substantiality</Term> requires that the segment is large and profitable enough to justify the fixed costs of tailored product, pricing, or channel investments.</>,
            <><Term>Accessibility</Term> requires that the firm can reach and serve the segment selectively through existing or buildable communication and distribution channels.</>,
            <><Term>Differential responsiveness and stability</Term> require that segments react differently to marketing mix elements and remain coherent long enough for a strategy to pay off.</>,
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <Slide id="analytical-approaches-to-market-segmentation" border className="!py-8">
        <SlideHeading>Analytical Approaches to Market Segmentation</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P><Term>Cluster analysis</Term> and <Term>latent class models</Term> group customers empirically based on survey ratings, purchase histories, or conjoint part-worth utilities.</P></Ruled>
            <Ruled><P><Term>Conjoint-based segmentation</Term> is particularly valuable for strategy because it groups buyers directly by how they trade off concrete product features against price.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Behavioral database segmentation</Term> uses observed transaction logs (recency, frequency, basket composition, and margin) to partition an existing customer base.</P></Ruled>
            <Ruled><P>Whatever algorithm generates candidate clusters, executive judgment must evaluate whether a segment fits the firm&apos;s operational capabilities and brand credibility.</P></Ruled>
          </div>
        </div>
      </Slide>

      <PartSlide
        n={2}
        title="Target Market Selection and Strategic Focus"
        lines={[
          <>Segmentation is a diagnostic exercise that maps the market, whereas <Term>targeting</Term> is a resource-commitment decision specifying whom the firm chooses to serve and whom it deliberately declines to serve.</>,
          "Selecting target segments requires weighing segment structural attractiveness against the firm's relative competitive strength.",
        ]}
      />

      <Slide id="evaluating-segment-attractiveness-and-competitive-fit" border className="!py-6" exercise={exercise["evaluating-segment-attractiveness-and-competitive-fit"]}>
        <SlideHeading className="!mb-5">Evaluating Segment Attractiveness and Competitive Fit</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <Plate><SegmentMatrix /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Segment attractiveness</Term> depends on segment size, growth trajectory, gross margin potential, intensity of incumbent rivalry, and buyer bargaining power.</P></Ruled>
            <Ruled><P><Term>Competitive strength</Term> depends on whether the firm&apos;s capabilities, cost structure, technology, and brand reputation give it a clear edge over rivals in serving that segment&apos;s specific needs.</P></Ruled>
            <Ruled><P>The largest or fastest-growing segment in an industry is often the worst target for a smaller challenger if entrenched incumbents already enjoy overwhelming scale advantages there.</P></Ruled>
            <Ruled><P>Profitable targeting finds segments where customer pain points match capabilities that the firm uniquely possesses or can build faster than rivals.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="targeting-breadth-niche-multi-segment-and-mass-customization" border className="!py-8" exercise={exercise["targeting-breadth-niche-multi-segment-and-mass-customization"]}>
        <SlideHeading>Targeting Breadth: Niche, Multi-Segment, and Mass Customization</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P><Term>Concentrated niche targeting</Term> focuses limited resources on dominating a single well-defined segment, trading total market volume for deep specialization and pricing power.</P></Ruled>
          <Ruled><P><Term>Differentiated multi-segment targeting</Term> serves several distinct segments with tailored offerings, brands, or price tiers, capturing broader scale at higher operational complexity.</P></Ruled>
          <Ruled><P><Term>Mass customization</Term> and <Term>modular platforms</Term> combine standardized core components with configurable software or service modules to serve heterogeneous tastes at near-standard cost.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[60ch]`}>Choosing targeting breadth depends directly on the firm&apos;s capital resources, operational flexibility, and exposure to specialized rivals.</p>
      </Slide>

      <Slide id="negative-targets-and-disciplined-deselection" border className="!py-8">
        <SlideHeading>Negative Targets and Disciplined Deselection</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none">Strategic targeting requires defining <Term>negative targets</Term> (explicit non-customer groups) with as much clarity as priority target segments.</P></Ruled>
          <div className={TWO}>
            <Ruled><P>Acquiring misfit accounts whose needs diverge from the core product triggers expensive one-off engineering requests, high support loads, and rapid early churn.</P></Ruled>
            <Ruled><P>Chasing price-driven cherry-pickers dilutes premium brand associations among core customers who value quality and reliability.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Disciplined sales qualification and transparent product positioning guide misfit prospects away early, preserving resources for high-fit segments.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-targeting-choices-for-a-regional-b2b-cloud-security-startup" border className="!py-8">
        <SlideHeading>Discussion: Targeting Choices for a Regional B2B Cloud Security Startup</SlideHeading>
        <Discussion
          scenario={"A thirty-person cybersecurity firm has built an automated compliance-monitoring tool that works equally well for community hospitals, mid-sized credit unions, and e-commerce retailers, but its sales budget can fund vertical specialization in only one sector for the next eighteen months."}
          question={"Which criteria from segment attractiveness and competitive fit should leadership measure before choosing its beachhead market, and what risks arise if it tries to sell to all three verticals at once?"}
        />
      </Slide>

      <PartSlide
        n={3}
        title="Competitive Positioning and Trade-Off Frontiers"
        lines={[
          <>Once target segments are selected, <Term>positioning</Term> defines how the offering occupies a clear, valued, and defensible place in target customers&apos; minds relative to competing alternatives.</>,
          "Strategy requires trade-offs: choosing what not to offer so the firm can excel on the dimensions target buyers care about most.",
        ]}
      />

      <Slide id="value-propositions-points-of-parity-and-points-of-differentiation" border className="!py-8" exercise={exercise["value-propositions-points-of-parity-and-points-of-differentiation"]}>
        <SlideHeading>Value Propositions, Points of Parity, and Points of Differentiation</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none">A strategic <Term>value proposition</Term> states the target segment, the competitive frame of reference, the primary benefit delivered, and the credible reason to believe.</P></Ruled>
          <div className={TWO}>
            <Ruled><P><Term>Points of parity (POPs)</Term> are baseline category standards where a brand must perform adequately just to be considered a legitimate contender, or to neutralize a rival&apos;s claimed strength.</P></Ruled>
            <Ruled><P><Term>Points of differentiation (PODs)</Term> are attributes or benefits that target customers strongly value, believe the brand uniquely delivers, and cannot easily obtain from competitors.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Investing heavily to turn a low-relevance attribute into a point of differentiation wastes capital if customers are unwilling to pay for that difference.</P></Ruled>
        </div>
      </Slide>

      <Slide id="perceptual-maps-and-the-price-benefit-productivity-frontier" border className="!py-6" exercise={exercise["perceptual-maps-and-the-price-benefit-productivity-frontier"]}>
        <SlideHeading className="!mb-5">Perceptual Maps and the Price-Benefit Productivity Frontier</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Perceptual maps</Term> plot competing brands in a low-dimensional space defined by the key decision attributes that customers use when comparing options.</P></Ruled>
            <Ruled><P>The <Term>productivity frontier</Term> represents the maximum customer-perceived benefit currently achievable in the industry at each price point given existing technology and operations.</P></Ruled>
            <Ruled><P>Firms on the frontier make coherent strategic choices: offering stripped-down operations for a low price (Ryanair, Aldi) or higher-cost capabilities for superior performance (Singapore Airlines, Miele).</P></Ruled>
            <Ruled><P>Firms positioned well inside the frontier suffer from operational inefficiency or muddled positioning, offering mediocre benefits at mid-to-high prices.</P></Ruled>
          </div>
          <Plate><FrontierLab /></Plate>
        </div>
      </Slide>

      <Slide id="avoiding-the-stuck-in-the-middle-trap-and-repositioning-legacy-brands" border className="!py-8">
        <SlideHeading>Avoiding the Stuck-in-the-Middle Trap and Repositioning Legacy Brands</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Porter&apos;s <Term>&quot;stuck-in-the-middle&quot; trap</Term> occurs when a firm lacks the low cost structure required to win price-sensitive buyers and lacks the distinctive quality or brand cachet required to command premium margins.</P></Ruled>
            <Ruled><P>Legacy market leaders often drift into the middle as low-cost entrants attack from below and specialized innovators peel away high-margin enthusiasts from above.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Repositioning</Term> an established brand requires coordinated changes in product engineering, pricing, service delivery, and distribution rather than a superficial slogan refresh.</P></Ruled>
            <Ruled><P>Before repositioning upward, managers must verify that alienating legacy core buyers will not collapse volume faster than skeptical new segments adopt the brand.</P></Ruled>
          </div>
        </div>
      </Slide>

      <PartSlide
        n={4}
        title="Positioning for Human Buyers and AI Shortlists"
        lines={[
          "In contemporary markets, a brand's positioning must persuade two fundamentally different evaluators: human buyers and AI assistants that construct candidate shortlists.",
          "Each audience processes brand claims, category membership, and trade-offs through distinct mechanisms.",
        ]}
      />

      <Slide id="human-associative-positioning-versus-ai-shortlist-construction" border className="!py-6" exercise={exercise["human-associative-positioning-versus-ai-shortlist-construction"]}>
        <SlideHeading className="!mb-5">Human Associative Positioning Versus AI Shortlist Construction</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Human buyers store brand positioning in <Term>associative memory networks</Term> shaped by advertising storytelling, packaging cues, social proof, and personal usage emotion.</P></Ruled>
          <Ruled><P>When a buyer asks an AI assistant for &quot;the best lightweight commuter e-bike under $2,000 for rainy climates,&quot; the model retrieves candidates from web consensus, third-party expert reviews, structured catalog specifications, and category taxonomies.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[54rem]"><TwoEvaluators /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Vague lifestyle slogans (&quot;Ride the Future&quot;) provide zero signal to an AI agent filtering on weight in kilograms, IPX water-resistance ratings, battery range, and warranty terms.</P></Ruled>
          <Ruled><P>Strategic positioning now requires pairing human-resonant brand meaning with <Term>machine-verifiable proof points</Term> and explicit category-use-case associations across authoritative third-party sources.</P></Ruled>
        </div>
      </Slide>

      <Slide id="attribute-salience-and-trade-offs-under-delegated-evaluation" border className="!py-8">
        <SlideHeading>Attribute Salience and Trade-Offs Under Delegated Evaluation</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Human shoppers facing twenty technical attributes often simplify choice by relying on one or two <Term>salient cues</Term> such as brand familiarity or visual design.</P></Ruled>
            <Ruled><P>AI shopping agents evaluate multi-attribute trade-offs simultaneously, exposing hidden weaknesses such as short warranties, costly consumables, or slow delivery.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Buyer delegation prompts vary in <Term>goal specificity</Term>: vague prompts leave attribute weights to model priors, whereas specific prompts impose hard constraints (Wadi &amp; Ma, 2026).</P></Ruled>
            <Ruled><P>Brands positioned around concrete use cases capture high retrieval share whenever buyer prompts specify exact operating conditions.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="category-entry-points-in-human-memory-and-ai-prompts" border className="!py-8">
        <SlideHeading>Category Entry Points in Human Memory and AI Prompts</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none"><Term>Category entry points</Term> are the concrete situations, problems, and occasions that trigger a buyer to think of purchasing within a category.</P></Ruled>
          <div className={TWO}>
            <Ruled><P>Building <Term>mental availability</Term> in human markets requires linking the brand to diverse buying situations, such as commuting, gifting, or emergency replacement.</P></Ruled>
            <Ruled><P>In conversational AI discovery, buyers express those exact situational triggers directly as natural-language prompts before naming any brand.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Publishing authoritative use-case guides, comparison benchmarks, and customer reviews anchored to real situations strengthens retrieval across both human memory and AI assistants.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        n={5}
        title="Operationalizing STP Through the Positioning Statement"
        lines={[
          <>Segmentation, targeting, and positioning (<Term>STP</Term>) only create competitive advantage when every downstream functional team executes against the same strategic blueprint.</>,
          "Internal alignment turns an abstract positioning statement into consistent daily operational trade-offs.",
        ]}
      />

      <Slide id="aligning-the-organization-around-strategic-trade-offs" border className="!py-8">
        <SlideHeading>Aligning the Organization Around Strategic Trade-Offs</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>A disciplined internal <Term>positioning charter</Term> states who the target customer is, who the firm declines to serve, and which two attributes the firm wins on.</P></Ruled>
            <Ruled><P>Equally important, the charter specifies which secondary attributes the firm explicitly accepts trailing on so unit costs remain controlled.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Southwest Airlines historically preserved fast gate turnarounds and low fares by refusing assigned seating, multi-class cabins, hub transfers, and hot meals.</P></Ruled>
            <Ruled><P>Shared trade-off rules across engineering, marketing, and sales prevent feature creep and protect margin integrity.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="common-positioning-failures-in-practice" border className="!py-8">
        <SlideHeading>Common Positioning Failures in Practice</SlideHeading>
        <ol className={`grid w-full gap-x-10 gap-y-6 md:grid-cols-2 ${LARGE}`}>
          {[
            <><Term>Under-positioning</Term> occurs when buyers have only a vague idea of what the brand stands for and view it as another interchangeable entrant.</>,
            <><Term>Over-positioning</Term> occurs when buyers perceive the brand so narrowly that they overlook its broader capabilities or accessible price tiers.</>,
            <><Term>Confused positioning</Term> results from frequent, contradictory shifts in messaging, pricing, and distribution channels across consecutive campaigns.</>,
            <><Term>Doubtful positioning</Term> arises when ambitious superiority claims lack credible engineering proof, warranties, or independent third-party validation.</>,
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <Slide id="measuring-positioning-effectiveness-over-time" border className="!py-8">
        <SlideHeading>Measuring Positioning Effectiveness Over Time</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Strategic positioning should be audited annually using both <Term>perceptual survey tracking</Term> among target segments and <Term>behavioral win-loss analysis</Term> against key competitors.</P></Ruled>
          <Ruled><P>In digital and agent-mediated channels, brand teams should also audit <Term>share of shortlist inclusion</Term> across representative buyer prompts and category use cases (Wadi &amp; Fredette, 2025).</P></Ruled>
          <Ruled><P>Widening gaps between <Term>intended positioning</Term> (what executives claim) and <Term>realized positioning</Term> (what buyers and AI assistants perceive) signal an urgent need for operational or communication correction.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-repositioning-a-heritage-department-store-chain" border className="!py-8">
        <SlideHeading>Discussion: Repositioning a Heritage Department Store Chain</SlideHeading>
        <Discussion
          scenario={"A century-old mid-tier department store faces shrinking foot traffic as discount fast-fashion chains capture budget shoppers and luxury specialty boutiques capture affluent buyers."}
          question={"Evaluate two strategic options: (a) downsizing store footprints to become a curated premium lifestyle retailer for urban professionals, or (b) converting into an off-price treasure-hunt value chain. What trade-offs, capability gaps, and human-plus-agent positioning shifts does each path entail?"}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Because customers differ in both willingness to pay and cost to serve, designing for the average customer leaves a firm vulnerable to focused competitors.",
            "Strategic segmentation groups buyers by underlying needs and benefits sought, then links those segments to observable descriptors for practical execution.",
            "Target market selection balances structural segment attractiveness against the firm's relative capability advantage, including defining which segments not to serve.",
            "Effective positioning pairs category points of parity with defensible points of differentiation along the price-benefit productivity frontier, making explicit operational trade-offs.",
            "In hybrid markets, brands must reinforce emotional associative positioning for humans with verifiable specifications and third-party category authority for AI shortlist builders.",
            "STP succeeds only when product engineering, pricing, channels, and customer service enforce the same positioning trade-offs.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
