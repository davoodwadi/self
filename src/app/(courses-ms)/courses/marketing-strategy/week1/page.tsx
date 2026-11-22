"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { CustomersChange, CustomersDiffer, OutcomeChain, PrinciplesLoop, Roadmap, SearchReach, StrategyLevels, ValueStick } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const SPLIT = "grid w-full items-center gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const STACK = "grid content-start gap-4";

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

export default function Week1Page() {
  return (
    <SlideDeck label="Week 1">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 1: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Foundations of Marketing Strategy and First Principles</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[54ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Marketing strategy aligns scarce organizational resources with evolving customer needs and rival reactions to create and capture durable economic value.
        </p>
      </Slide>

      <Slide id="tactical-execution-versus-marketing-strategy" border className="!py-8">
        <SlideHeading>Tactical Execution Versus Marketing Strategy</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Many organizations mistake busy marketing activity for a coherent marketing strategy.</P></Ruled>
            <Ruled><P>Launching a social media campaign, redesigning a package, or running a seasonal discount are <Term>tactical execution</Term> choices.</P></Ruled>
            <Ruled><P>Tactics fail to generate lasting profit when they are disconnected from a defensible strategic position.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Marketing strategy</Term> is the integrated pattern of decisions specifying which customers the firm will serve, what distinctive value it will offer them, and how it will defend that position against competitors over time.</P></Ruled>
            <Ruled><P>As a senior capstone, this course shifts perspective from executing individual marketing tools to allocating firm-wide resources for long-term performance.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="value-creation-and-value-capture" border className="!py-6" exercise={exercise["value-creation-and-value-capture"]}>
        <SlideHeading className="!mb-5">Value Creation and Value Capture</SlideHeading>
        <div className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="grid content-start gap-3">
            <Ruled><P>Every sustainable business strategy must solve two distinct problems: creating value for customers and capturing a share of that value as profit.</P></Ruled>
            <Ruled><P><Term>Value creation</Term> is the gap between a customer&apos;s maximum willingness to pay for an offering and the opportunity cost of the resources used to produce it.</P></Ruled>
            <Ruled><P><Term>Value capture</Term> is the portion of that total surplus retained by the firm as price minus unit cost.</P></Ruled>
            <Ruled><P>A firm that creates substantial customer value without barriers to imitation will see competitors drive prices down until captured profit approaches zero.</P></Ruled>
            <Ruled><P>Conversely, a firm that attempts to capture value through hidden fees or lock-in without creating genuine buyer surplus invites customer defection and regulatory intervention.</P></Ruled>
          </div>
          <Plate><ValueStick /></Plate>
        </div>
      </Slide>

      <PartSlide
        n={1}
        title="Marketing Strategy Across the Organization"
        lines={[
          "Strategy operates at three nested levels inside multi-business corporations and focused enterprises alike.",
          "Understanding how marketing contributes at each level clarifies why marketing strategy is a boardroom responsibility rather than a communications sub-function.",
        ]}
      />

      <Slide id="corporate-business-unit-and-marketing-strategy" border className="!py-8" exercise={exercise["corporate-business-unit-and-marketing-strategy"]}>
        <SlideHeading>Corporate, Business-Unit, and Marketing Strategy</SlideHeading>
        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <Plate><StrategyLevels /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Corporate strategy</Term> defines the overall scope of the firm, including which industries to enter or exit, how to allocate capital across business units, and which acquisitions to pursue.</P></Ruled>
            <Ruled><P><Term>Business-unit strategy</Term> specifies how an individual division competes within its chosen industry to outperform rivals.</P></Ruled>
            <Ruled><P><Term>Marketing strategy</Term> translates business-unit ambitions into specific target customer choices, value propositions, market-based asset investments, and go-to-market configurations.</P></Ruled>
            <Ruled><P>Information flows upward as well as downward, because customer insights and shifting demand patterns discovered by marketing must inform corporate capital allocation.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="market-based-assets-and-competitive-advantage" border className="!py-8">
        <SlideHeading>Market-Based Assets and Competitive Advantage</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none">Accounting balance sheets record tangible assets such as factories, vehicles, and cash, yet most of a modern firm&apos;s market valuation resides in intangible <Term>market-based assets</Term>.</P></Ruled>
          <div className={TWO}>
            <Ruled><P><Term>Relational market-based assets</Term> are bonds of trust and integration built with external parties, including loyal customers, distribution partners, and key suppliers.</P></Ruled>
            <Ruled><P><Term>Intellectual market-based assets</Term> are proprietary stocks of knowledge that the firm possesses about customer tastes, segment elasticities, and category dynamics.</P></Ruled>
            <Ruled><P>Unlike physical equipment, which depreciates with use, well-managed market-based assets such as brand reputation and customer relationships often strengthen through repeated interaction.</P></Ruled>
            <Ruled><P><Term>Sustainable competitive advantage</Term> arises when these market-based assets are valuable to buyers, rare among competitors, and costly or slow for rivals to imitate.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="why-marketing-strategies-fail-in-practice" border className="!py-8">
        <SlideHeading>Why Marketing Strategies Fail in Practice</SlideHeading>
        <p className={`${BIG} max-w-[60ch]`}>Strategic failures rarely occur because managers lack effort. They occur because strategies violate basic economic and behavioral realities of the marketplace.</p>
        <ol className="mt-8 grid w-full gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            "Some firms treat the market as homogeneous and offer a compromise product that satisfies no segment well.",
            "Other firms optimize for today's core buyers while ignoring demographic, technological, or behavioral shifts that erode future demand.",
            "Still others project revenue gains from a price cut or product launch under the naive assumption that competitors will remain passive.",
            "Finally, many firms spread marketing budgets thinly across dozens of initiatives without reaching the minimum scale needed to move any market metric.",
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <PartSlide
        n={2}
        title="The Four First Principles of Marketing Strategy"
        lines={[
          <>Following Palmatier and Sridhar, effective marketing strategy can be organized around four foundational realities known as the <Term>First Principles of Marketing Strategy</Term>.</>,
          "Every analytical tool and managerial decision in this twelve-week course addresses one or more of these four principles.",
        ]}
      />

      <Slide id="principle-1-and-principle-2-customers-differ-and-customers-change" border className="!py-6" exercise={exercise["principle-1-and-principle-2-customers-differ-and-customers-change"]}>
        <SlideHeading className="!mb-5">Principle 1 and Principle 2: Customers Differ and Customers Change</SlideHeading>
        <div className="grid w-full items-start gap-x-10 gap-y-6 md:grid-cols-2">
          <div className="grid content-start gap-3">
            <Plate><CustomersDiffer /></Plate>
            <Ruled><P><Term>Principle 1</Term> states that all customers differ in their preferences, willingness to pay, usage volume, and cost to serve.</P></Ruled>
            <Ruled><P>Managing <Term>customer heterogeneity</Term> requires segmenting the market, selecting attractive targets, and building differentiated positioning rather than chasing average tastes (Week 2).</P></Ruled>
          </div>
          <div className="grid content-start gap-3">
            <Plate><CustomersChange /></Plate>
            <Ruled><P><Term>Principle 2</Term> states that all customers change as they gain category experience, move through personal or organizational life stages, and encounter new external norms.</P></Ruled>
            <Ruled><P>Managing <Term>customer dynamics</Term> requires lifecycle strategies for acquisition, expansion, and retention grounded in customer lifetime value rather than single-transaction margin (Week 3).</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="principle-3-and-principle-4-competitors-react-and-resources-are-limited" border className="!py-6" exercise={exercise["principle-3-and-principle-4-competitors-react-and-resources-are-limited"]}>
        <SlideHeading className="!mb-5">Principle 3 and Principle 4: Competitors React and Resources Are Limited</SlideHeading>
        <div className={SPLIT}>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Principle 3</Term> states that all competitors react to profitable market positions through imitation, price cutting, innovation, or channel foreclosure.</P></Ruled>
            <Ruled><P>Managing <Term>competitive reaction</Term> requires building isolating mechanisms such as brand equity, switching costs, network effects, and B2B account integration (Weeks 4 through 9).</P></Ruled>
            <Ruled><P><Term>Principle 4</Term> states that all resources are limited, including marketing budgets, sales-force hours, engineering capacity, and executive attention.</P></Ruled>
            <Ruled><P>Managing <Term>resource limits</Term> requires empirical trade-off rules that allocate capital across products, regions, and time horizons to maximize long-term firm value (Weeks 10 through 12).</P></Ruled>
          </div>
          <Plate><PrinciplesLoop /></Plate>
        </div>
      </Slide>

      <Slide id="connecting-inputs-assets-and-financial-outcomes" border className="!py-8">
        <SlideHeading>Connecting Inputs, Assets, and Financial Outcomes</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Strategic decisions do not jump directly from advertising spend to shareholder wealth. They work through an observable chain of intermediate outcomes.</p>
        <Plate className="mt-6"><OutcomeChain /></Plate>
        <div className="mt-6 grid w-full gap-x-10 gap-y-4 md:grid-cols-3">
          <Ruled><P>Marketing investments build <Term>market-based assets</Term> such as awareness, perceived quality, channel coverage, and installed base.</P></Ruled>
          <Ruled><P>Those assets change <Term>customer behaviors</Term>, increasing trial, repeat purchase rates, share of wallet, willingness to pay, and word-of-mouth referrals.</P></Ruled>
          <Ruled><P>Improved customer behaviors then generate superior <Term>financial performance</Term>: higher revenue growth, stronger gross margins, more predictable cash flows, and lower business risk.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-diagnosing-a-stalled-direct-to-consumer-brand" border className="!py-8">
        <SlideHeading>Discussion: Diagnosing a Stalled Direct-to-Consumer Brand</SlideHeading>
        <Discussion
          scenario={"A direct-to-consumer mattress company grew rapidly for four years through social media ads and $100 referral coupons, but its customer acquisition cost has doubled while operating margins turned negative after twenty copycat rivals entered."}
          question={"Using the four first principles of marketing strategy, which specific principles did management neglect during its growth phase, and which market-based assets does the firm currently lack?"}
        />
      </Slide>

      <PartSlide
        n={3}
        title="Strategic Situation Analysis and the Case Method"
        lines={[
          "Before formulating a strategy, managers must diagnose the firm's internal capabilities and external environment objectively.",
          "Structured situation analysis prevents teams from jumping prematurely to pet tactics or misreading symptoms as root causes.",
        ]}
      />

      <Slide id="the-5cs-situation-analysis-framework" border className="!py-8" exercise={exercise["the-5cs-situation-analysis-framework"]}>
        <SlideHeading>The 5Cs Situation Analysis Framework</SlideHeading>
        <div className="grid w-full gap-x-7 gap-y-5 md:grid-cols-2 lg:grid-cols-5">
          <Ruled><P><Term>Company analysis</Term> evaluates the firm&apos;s cost structure, technological capabilities, product portfolio, financial slack, and existing brand reputation.</P></Ruled>
          <Ruled><P><Term>Customer analysis</Term> examines segment sizes, unmet needs, decision processes, switching barriers, and sensitivity to price and quality.</P></Ruled>
          <Ruled><P><Term>Competitor analysis</Term> identifies direct and indirect rivals, their cost positions, strategic objectives, resource strengths, and historical reaction patterns.</P></Ruled>
          <Ruled><P><Term>Collaborator analysis</Term> assesses upstream suppliers, downstream retailers, marketplace platforms, and alliance partners whose incentives must align with the firm&apos;s strategy.</P></Ruled>
          <Ruled><P><Term>Context analysis</Term> scans macro-environmental shifts across regulation, macroeconomics, sociocultural norms, ecological constraints, and technological disruption.</P></Ruled>
        </div>
      </Slide>

      <Slide id="distinguishing-strategic-root-causes-from-surface-symptoms" border className="!py-8">
        <SlideHeading>Distinguishing Strategic Root Causes from Surface Symptoms</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>In strategic case analysis, declining market share, rising churn, or margin compression are <Term>performance symptoms</Term> rather than strategic problems.</P></Ruled>
            <Ruled><P>Recommending &quot;increase advertising by 15 percent&quot; in response to falling market share fails if share is falling because a rival introduced a superior technology at a lower cost.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Effective diagnosis traces each symptom back to a specific mismatch among target segments, value proposition, competitive barriers, and resource allocation.</P></Ruled>
            <Ruled><P>Every strategic recommendation must explicitly state what the firm will stop doing or deprioritize in order to fund what it proposes to start doing.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="evaluating-strategic-options-against-financial-and-risk-criteria" border className="!py-8" exercise={exercise["evaluating-strategic-options-against-financial-and-risk-criteria"]}>
        <SlideHeading>Evaluating Strategic Options Against Financial and Risk Criteria</SlideHeading>
        <p className={`${BIG} max-w-[60ch]`}>A complete strategic recommendation compares at least two mutually exclusive strategic options rather than advocating a single path in isolation.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Each option is evaluated on quantitative <Term>unit economics</Term>, including required upfront investment, break-even volume, contribution margin, and payback horizon.</P></Ruled>
          <Ruled><P>Each option is also evaluated on <Term>strategic fit</Term>: whether the firm possesses the capabilities to execute it and how competitors are likely to counter-move.</P></Ruled>
          <Ruled><P><Term>Sensitivity analysis</Term> tests whether the recommended strategy remains viable under pessimistic assumptions about customer adoption or rival price cuts.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        n={4}
        title="Strategy in Human and Agent-Mediated Markets"
        lines={[
          "For decades, marketing strategy assumed that a human decision-maker directly searches, reads advertisements, visits stores, and experiences friction when comparing alternatives.",
          "The emergence of autonomous artificial intelligence agents that search, evaluate, and purchase on buyers' behalf alters several foundational assumptions of competitive strategy.",
        ]}
      />

      <Slide id="how-ai-shopping-agents-compress-search-and-switching-costs" border className="!py-6" exercise={exercise["how-ai-shopping-agents-compress-search-and-switching-costs"]}>
        <SlideHeading className="!mb-5">How AI Shopping Agents Compress Search and Switching Costs</SlideHeading>
        <div className="grid w-full gap-4">
          <Ruled><P className="!max-w-none">An <Term>AI agent</Term> is a software system powered by a large language model and tool integrations that can gather market information, evaluate options, and execute transactions for a human or organizational principal.</P></Ruled>
          <div className="grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2">
            <div className="grid content-start gap-3">
              <Plate><SearchReach buyer="human" /></Plate>
              <Ruled><P>Human buyers face high cognitive search costs, so they typically inspect only a handful of familiar brands and rely heavily on habit during repeat purchases.</P></Ruled>
            </div>
            <div className="grid content-start gap-3">
              <Plate><SearchReach buyer="agent" /></Plate>
              <Ruled><P>AI agents can query dozens of competing catalogs, parse technical specifications, and compute all-in delivered prices in seconds, drastically lowering external search costs (Wadi &amp; Ma, 2026).</P></Ruled>
            </div>
          </div>
          <Ruled><P className="!max-w-none">Consequently, competitive advantages built purely on consumer search fatigue, opaque fee structures, or habitual inertia erode rapidly as purchase delegation rises.</P></Ruled>
        </div>
      </Slide>

      <Slide id="value-creation-versus-inertia-traps-in-agent-mediated-markets" border className="!py-8">
        <SlideHeading>Value Creation Versus Inertia Traps in Agent-Mediated Markets</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <Ruled><P>Firms differentiated by superior reliability, verifiable performance, low total cost, or explicit buyer trust gain share when agents compare options objectively.</P></Ruled>
          <Ruled><P>Conversely, business models built on confusing subscription tiers, buried surcharges, or comparison friction face sharp margin pressure when agents strip away complexity.</P></Ruled>
          <Ruled><P>Even AI agents are not perfectly rational calculators: experiments show LLM shopping agents still display heuristic shortcuts, position biases, and framing sensitivities (Wadi &amp; Ma, 2026).</P></Ruled>
          <Ruled><P>Modern marketing strategists must therefore design positioning, brand equity, channels, and pricing for a hybrid market of human buyers and delegated AI agents.</P></Ruled>
        </div>
      </Slide>

      <Slide id="designing-dual-audience-value-propositions" border className="!py-8">
        <SlideHeading>Designing Dual-Audience Value Propositions</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none">A <Term>dual-audience strategy</Term> recognizes that human principals set high-level goals while software agents increasingly screen detailed product attributes.</P></Ruled>
          <div className={TWO}>
            <Ruled><P>For human buyers, memorable brand narratives, intuitive user experiences, and emotional trust remain decisive drivers of preference.</P></Ruled>
            <Ruled><P>For delegated AI agents, structured technical specifications, transparent all-in pricing, reliable fulfillment records, and verified third-party reviews govern shortlist inclusion.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Firms that align authentic human brand promise with verifiable operational data reinforce their competitive advantage across both audiences simultaneously.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        n={5}
        title="Architecture of the Twelve-Week Capstone"
        lines={[
          "This course progresses systematically from diagnosing markets and customers to building isolating mechanisms, executing go-to-market levers, and proving financial impact.",
          "Each week integrates foundational strategic theory, quantitative analytical logic, and implications for human and agent-mediated competition.",
        ]}
      />

      <Slide id="mapping-the-capstone-journey" border className="!py-6">
        <SlideHeading className="!mb-5">Mapping the Capstone Journey</SlideHeading>
        <Plate className="mx-auto max-w-[56rem]"><Roadmap /></Plate>
        <div className="mt-5 grid w-full gap-x-10 gap-y-3 md:grid-cols-2">
          <Ruled><P>Weeks 1 through 4 establish the <Term>core strategic problems</Term>: first principles, customer heterogeneity and positioning, customer dynamics and lifetime value, and competitive reaction.</P></Ruled>
          <Ruled><P>Weeks 5 through 9 examine <Term>market-based assets and commercial levers</Term>: brand architecture and reputation, innovation and platforms, pricing, channels, and B2B account strategy.</P></Ruled>
          <Ruled><P>Weeks 10 through 12 integrate <Term>firm-wide governance</Term>: marketing mix resource allocation, global and sustainable strategy, and the marketing-finance interface.</P></Ruled>
          <Ruled><P>Across every module, students apply quantitative frameworks to real strategic trade-offs rather than memorizing isolated definitions.</P></Ruled>
        </div>
      </Slide>

      <Slide id="linking-qualitative-judgment-to-quantitative-evidence" border className="!py-8">
        <SlideHeading>Linking Qualitative Judgment to Quantitative Evidence</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none">Quantitative analytics reveal how markets behaved in the past, whereas strategic judgment frames new value propositions that do not yet exist in historical data.</P></Ruled>
          <div className={TWO}>
            <Ruled><P><Term>Numbers without strategic framing</Term> produce myopic local optimization, such as maximizing click-through rates while eroding long-term brand trust.</P></Ruled>
            <Ruled><P><Term>Strategic vision without unit-economic arithmetic</Term> produces unsustainable cash burn when customer acquisition costs exceed lifetime margin.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Effective marketing leadership pairs clear causal hypotheses with disciplined financial and empirical verification.</P></Ruled>
        </div>
      </Slide>

      <Slide id="expectations-for-case-analysis-and-strategic-rigor" border className="!py-8">
        <SlideHeading>Expectations for Case Analysis and Strategic Rigor</SlideHeading>
        <p className={`${BIG} max-w-[60ch]`}>Throughout the semester, strategic claims must be backed by explicit mechanisms and arithmetic rather than vague appeals to &quot;brand awareness&quot; or &quot;synergy.&quot;</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>When proposing a target segment, specify its size, willingness to pay, cost to serve, and why competitors have left it underserved.</P></Ruled>
          <Ruled><P>When proposing a product, price, or channel move, trace how the strongest rival will respond within six to eighteen months and what barrier protects the firm&apos;s return.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-auditing-your-everyday-subscriptions-against-ai-delegation" border className="!py-8">
        <SlideHeading>Discussion: Auditing Your Everyday Subscriptions Against AI Delegation</SlideHeading>
        <Discussion
          scenario={"Consider three services that consumers routinely renew on autopilot: retail bank checking accounts, mobile phone plans, and home broadband internet."}
          question={"If 40 percent of households authorized an AI financial assistant to audit bills and switch providers whenever net annual savings exceeded $120, how would incumbent retention and pricing strategies in these industries have to change?"}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Marketing strategy specifies where the firm competes, how it creates distinctive customer value, and what isolating mechanisms allow it to capture durable profit.",
            "Market-based assets (customer relationships, brand equity, channel partnerships, and market knowledge) link marketing investments to long-term shareholder value.",
            "All marketing strategy problems map onto four first principles: customers differ, customers change, competitors react, and resources are limited.",
            "Structured 5Cs diagnosis separates observable performance symptoms from underlying strategic mismatches and forces explicit resource trade-offs.",
            "Autonomous AI shopping and procurement agents compress external search costs, rewarding genuine product and brand value while penalizing business models built on buyer inertia.",
            "Every strategic recommendation must account for unit economics, organizational capability fit, and anticipated competitor counter-moves.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
