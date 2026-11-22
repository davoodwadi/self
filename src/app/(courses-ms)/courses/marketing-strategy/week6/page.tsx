"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { AIStack, ChasmCurve, HorizonsMatrix, NetworkLab, ServitizationLadder } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const STACK = "grid content-start gap-4";
const FIGURE_LEFT = "grid w-full items-center gap-8 lg:grid-cols-[6fr_5fr] lg:gap-12";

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

function NumberedGrid({ items, cols = "md:grid-cols-2", className = LARGE }: { items: React.ReactNode[]; cols?: string; className?: string }) {
  return (
    <ol className={`grid w-full gap-x-10 gap-y-6 ${cols} ${className}`}>
      {items.map((line, i) => (
        <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
      ))}
    </ol>
  );
}

export default function Week6Page() {
  return (
    <SlideDeck label="Week 6">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 6: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Innovation, New Product Strategy, and Technology Markets</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Sustainable organic growth requires balancing incremental and radical innovation portfolios, crossing the mainstream adoption chasm, and building network, service, or data moats around new offerings.
        </p>
      </Slide>

      <Slide id="why-innovation-is-essential-to-marketing-strategy" border className="!py-8">
        <SlideHeading>Why Innovation Is Essential to Marketing Strategy</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Cost cutting and retention optimization protect existing cash flows, but no product category stays static forever as customer needs evolve and technologies shift.</P></Ruled>
            <Ruled><P>Empirical studies across consumer, industrial, and technology sectors show that new products and services launched within the prior five years account for a substantial share of top-quartile revenue growth and stock-market valuation gains.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Yet new product failure rates remain stubbornly high, not primarily because engineering fails to work, but because offerings misread target willingness to pay, underestimate switching friction, or launch without a viable <Term>go-to-market wedge</Term>.</P></Ruled>
            <Ruled><P>Marketing strategy participates from day one of innovation, shaping which problems R&amp;D solves rather than merely writing launch ads after engineering freezes the design.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="balancing-the-innovation-portfolio-core-adjacent-and-transformational-bets" border className="!py-6" exercise={exercise["balancing-the-innovation-portfolio-core-adjacent-and-transformational-bets"]}>
        <SlideHeading className="!mb-5">Balancing the Innovation Portfolio: Core, Adjacent, and Transformational Bets</SlideHeading>
        <div className={FIGURE_LEFT}>
          <Plate><HorizonsMatrix /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Core incremental innovations</Term> improve performance, packaging, or cost efficiency for existing customers in existing categories (such as annual smartphone camera refinements or faster detergent Pods).</P></Ruled>
            <Ruled><P><Term>Adjacent innovations</Term> extend proven firm capabilities into neighboring customer segments or related product categories (such as a power-tool maker launching cordless lawn mowers on the same battery pack).</P></Ruled>
            <Ruled><P><Term>Radical or transformational innovations</Term> introduce fundamentally new technologies and business models that create entirely new markets (such as mRNA therapeutics or cloud computing).</P></Ruled>
            <Ruled><P>Healthy enterprises deliberately ring-fence capital across all three horizons (often near a 70-20-10 split) so urgent quarterly maintenance on core products does not starve long-term renewal.</P></Ruled>
          </div>
        </div>
      </Slide>

      <PartSlide
        id="part-1-development-governance-and-market-diffusion"
        n={1}
        title="Development Governance and Market Diffusion"
        lines={[
          "Turning raw inventions into commercial successes requires matching development governance to uncertainty levels and managing how innovations diffuse across distinct adopter groups.",
          "Different buyer segments adopt new technologies for fundamentally different reasons.",
        ]}
      />

      <Slide id="stage-gate-discipline-versus-agile-build-measure-learn" border className="!py-8" exercise={exercise["stage-gate-discipline-versus-agile-build-measure-learn"]}>
        <SlideHeading>Stage-Gate Discipline Versus Agile Build-Measure-Learn</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Traditional <Term>Stage-Gate</Term> systems divide development into sequential phases (ideation, business case, engineering, testing, commercialization) separated by executive go/kill funding gates.</P></Ruled>
            <Ruled><P>Stage-Gate excels in capital-intensive, regulated physical industries (pharmaceuticals, aerospace, automotive) where post-launch hardware defects are catastrophic and irreversible.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Agile and Lean Startup</Term> methods deploy <Term>Minimum Viable Products (MVPs)</Term> rapidly to real users, testing risky demand and willingness-to-pay hypotheses before writing full production scale systems.</P></Ruled>
          </div>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Hybrid product strategies apply strict Stage-Gate safety and capital gates to hardware architecture while running fast iterative customer discovery sprints on software features and commercial packaging.</p>
      </Slide>

      <Slide id="diffusion-of-innovations-and-crossing-the-chasm" border className="!py-6" exercise={exercise["diffusion-of-innovations-and-crossing-the-chasm"]}>
        <SlideHeading className="!mb-5">Diffusion of Innovations and Crossing the Chasm</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Rogers identified five product characteristics that accelerate adoption: high <Term>relative advantage</Term>, high <Term>compatibility</Term> with existing habits, low <Term>complexity</Term>, easy <Term>trialability</Term>, and high <Term>observability</Term> of results.</P></Ruled>
          <Ruled><P>In high-technology markets, Geoffrey Moore highlighted a dangerous &quot;<Term>chasm</Term>&quot; separating Early Adopters (visionaries seeking a bold competitive breakthrough) from the Early Majority (pragmatists seeking proven reliability and industry references).</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[56rem]"><ChasmCurve /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Startups stall in the chasm when they mistake early enthusiast excitement for mainstream readiness and scatter sales efforts across ten industries at once.</P></Ruled>
          <Ruled><P>Crossing the chasm requires concentrating resources on dominating a single <Term>beachhead</Term> niche with a &quot;<Term>whole product</Term>&quot; solution (core technology plus integrations, training, support, and peer references) before expanding into adjacent verticals.</P></Ruled>
        </div>
      </Slide>

      <Slide id="managing-cannibalization-proactively" border className="!py-8">
        <SlideHeading>Managing Cannibalization Proactively</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Launching a next-generation product frequently steals sales from the firm&apos;s own profitable legacy line, a phenomenon known as <Term>cannibalization</Term>.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Fear of cannibalizing high-margin legacy film paralyzed Kodak even after its own engineers invented the digital camera, leaving outsiders to capture the inevitable transition.</P></Ruled>
          <Ruled><P>Strategic rule of thumb: if technological substitution is economically inevitable, it is far better to cannibalize your own legacy margins at a controlled pace than to let a competitor take the entire customer relationship.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-2-competing-in-network-markets-and-two-sided-platforms"
        n={2}
        title="Competing in Network Markets and Two-Sided Platforms"
        lines={[
          <>Many modern technology, payment, marketplace, and enterprise software markets exhibit <Term>increasing returns to adoption</Term> rather than traditional diminishing returns.</>,
          "Network economics fundamentally alters launch timing, pricing, and competitive defensibility.",
        ]}
      />

      <Slide id="direct-and-indirect-network-effects" border className="!py-6" exercise={exercise["direct-and-indirect-network-effects"]}>
        <SlideHeading className="!mb-5">Direct and Indirect Network Effects</SlideHeading>
        <Plate className="mx-auto mb-5 max-w-[54rem]"><NetworkLab /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-3">
          <Ruled><P><Term>Direct (same-side) network effects</Term> occur when a product becomes more valuable to each user as more peers use the exact same network, as in messaging apps, payment rails (Interac e-Transfer), or collaborative file standards.</P></Ruled>
          <Ruled><P><Term>Indirect (cross-side) network effects</Term> occur on multi-sided platforms when more participants on Side A (riders, gamers, shoppers) attract more suppliers on Side B (drivers, game studios, merchants), creating a mutually reinforcing flywheel.</P></Ruled>
          <Ruled><P>Not all large platforms enjoy unstoppable moats: if network value plateaus locally (city-by-city ride-hailing) or if users cheaply &quot;<Term>multi-home</Term>&quot; (running Uber and Lyft simultaneously on the same phone), rivals can contest market share.</P></Ruled>
        </div>
      </Slide>

      <Slide id="solving-the-chicken-and-egg-platform-launch-problem" border className="!py-8">
        <SlideHeading>Solving the Chicken-and-Egg Platform Launch Problem</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>A brand-new two-sided platform faces a classic <Term>cold-start trap</Term>: buyers refuse to join without sellers, and sellers refuse to invest without buyers.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P><Term>Strategy 1 (Single-Player Utility First)</Term>: Offer standalone software value before network scale arrives (&quot;come for the tool, stay for the network&quot;), as OpenTable did by selling restaurant table-management software before opening its consumer diner marketplace.</P></Ruled>
          <Ruled><P><Term>Strategy 2 (Subsidize the Marquee Side)</Term>: Offer free tools, guaranteed minimums, or zero commission to the price-sensitive or marquee side whose presence attracts the paying side.</P></Ruled>
          <Ruled><P><Term>Strategy 3 (Micro-Market Corral)</Term>: Launch at 100 percent density inside one university campus, one hospital network, or one narrow product category rather than achieving 0.1 percent density nationwide.</P></Ruled>
        </div>
      </Slide>

      <Slide id="standards-wars-openness-versus-proprietary-control" border className="!py-8">
        <SlideHeading>Standards Wars: Openness Versus Proprietary Control</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <Ruled><P>When incompatible technical standards battle to become the industry default (VHS versus Betamax, Blu-ray versus HD-DVD, or open versus closed AI model weights), firms face a trade-off between <Term>control</Term> and <Term>adoption speed</Term>.</P></Ruled>
          <Ruled><P><Term>Proprietary control</Term> maximizes margin capture per user if the firm wins, whereas <Term>open licensing</Term>, shared APIs, and ecosystem alliances expand total installed base rapidly to tip the standard.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-crossing-the-chasm-with-an-industrial-predictive-maintenance-sensor" border className="!py-8">
        <SlideHeading>Discussion: Crossing the Chasm With an Industrial Predictive-Maintenance Sensor</SlideHeading>
        <Discussion
          scenario={"An engineering spin-off from a Canadian university has sold pilot acoustic-monitoring sensors to six enthusiastic innovation-lab directors at mining, pulp-and-paper, and food-packaging firms, but mainstream plant managers refuse to sign plant-wide contracts without proven industry case studies and ERP maintenance integration."}
          question={"Using Moore's whole-product and beachhead framework, how should the startup narrow its target vertical, complete its whole-product ecosystem, and sequence its next twenty sales?"}
        />
      </Slide>

      <PartSlide
        id="part-3-service-strategy-and-servitization"
        n={3}
        title="Service Strategy and Servitization"
        lines={[
          "Services account for the majority of gross domestic product in advanced economies, and even traditional manufacturers increasingly compete through embedded digital services.",
          <><Term>Intangibility</Term>, <Term>heterogeneity</Term>, <Term>inseparability</Term>, and <Term>perishability</Term> create distinct strategic challenges and opportunities in services.</>,
        ]}
      />

      <Slide id="service-profit-chain-and-scalable-service-design" border className="!py-8">
        <SlideHeading>Service-Profit Chain and Scalable Service Design</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>The <Term>service-profit chain</Term> demonstrates that employee capability, tooling, and retention directly drive consistent service quality, which drives customer satisfaction, repeat retention, and margin.</P></Ruled>
          <Ruled><P>Because unscripted human service delivery varies from employee to employee and hour to hour, strategic service design pairs standardized back-office automation with empowered front-line judgment for high-value exceptions.</P></Ruled>
          <Ruled><P>Perishable service capacity (unsold hotel rooms, empty airline seats, idle consulting hours) cannot be inventoried for next month, making demand smoothing and dynamic <Term>yield management</Term> central to service profitability.</P></Ruled>
        </div>
      </Slide>

      <Slide id="servitization-and-outcome-based-business-models" border className="!py-6" exercise={exercise["servitization-and-outcome-based-business-models"]}>
        <SlideHeading className="!mb-5">Servitization and Outcome-Based Business Models</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>Servitization</Term> shifts a manufacturer from selling standalone physical equipment to delivering integrated product-service systems and guaranteed operational outcomes.</P></Ruled>
          <Ruled><P>Rolls-Royce&apos;s <Term>Power-by-the-Hour</Term> model charges airlines per flight hour of operational thrust rather than profiting mainly when spare parts break.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[56rem]"><ServitizationLadder /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>Outcome-based contracts</Term> align vendor and buyer incentives around uptime, generate recurring revenue, and capture proprietary machine telemetry.</P></Ruled>
          <Ruled><P>Executing servitization requires strong balance-sheet financing, remote diagnostic sensors, and responsive field-service logistics.</P></Ruled>
        </div>
      </Slide>

      <Slide id="managing-service-variability-and-recovery-paradoxes" border className="!py-8">
        <SlideHeading>Managing Service Variability and Recovery Paradoxes</SlideHeading>
        <NumberedGrid
          items={[
            "Because complex services involve real-time human and operational co-production, occasional delivery failures are inevitable even in top-tier organizations.",
            <>Unaddressed service failures trigger <Term>silent customer defection</Term> and negative electronic word of mouth across peer networks.</>,
            <>A swift, empathetic, empowered <Term>recovery</Term> that resolves the root problem without bureaucratic friction often restores retention above pre-failure baselines.</>,
            <>Systematic <Term>service blueprinting</Term> identifies recurring failure points early and builds automated fail-safes into high-friction customer transitions.</>,
          ]}
        />
      </Slide>

      <PartSlide
        id="part-4-competing-and-defending-moats-in-ai-native-categories"
        n={4}
        title="Competing and Defending Moats in AI-Native Categories"
        lines={[
          "When dozens of startups and incumbents build products on top of the exact same commercial foundation model APIs, model access alone ceases to be a competitive moat.",
          "Marketing and product strategists must distinguish fleeting thin wrappers from defensible AI-enabled businesses.",
        ]}
      />

      <Slide id="where-durable-advantage-accrues-in-the-ai-product-stack" border className="!py-6" exercise={exercise["where-durable-advantage-accrues-in-the-ai-product-stack"]}>
        <SlideHeading className="!mb-5">Where Durable Advantage Accrues in the AI Product Stack</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>A <Term>thin wrapper</Term> places a simple interface and prompt template over a public LLM API, allowing rivals or model providers to copy it within weeks.</P></Ruled>
          <Ruled><P><Term>Proprietary data flywheels</Term> build defensibility when user corrections, domain outcomes, or sensor logs create unique labeled feedback unavailable on the public web.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[54rem]"><AIStack /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>System-of-record workflow integration</Term> embeds intelligence inside enterprise approvals, compliance logs, and multi-team databases, creating durable procedural switching costs.</P></Ruled>
          <Ruled><P>Regulated enterprise buyers also pay premiums for <Term>trusted distribution</Term> backed by certified accuracy audits, data isolation, and liability governance.</P></Ruled>
        </div>
      </Slide>

      <Slide id="designing-products-for-both-human-users-and-autonomous-agent-callers" border className="!py-8">
        <SlideHeading>Designing Products for Both Human Users and Autonomous Agent Callers</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Digital product teams traditionally optimized visual screens, menus, and onboarding wizards exclusively for human clicks.</P></Ruled>
            <Ruled><P>Increasingly, customers invoke software services <Term>headlessly</Term> through autonomous AI agents orchestrating workflows across multiple applications via structured APIs.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Exposing clean, metered, <Term>machine-callable tool endpoints</Term> alongside intuitive human interfaces embeds the product directly inside agentic workflows.</P></Ruled>
            <Ruled><P>Usage-based pricing and authentication governance ensure automated agent calls expand margin rather than straining infrastructure unprofitably.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="using-synthetic-personas-carefully-in-concept-testing" border className="!py-8">
        <SlideHeading>Using Synthetic Personas Carefully in Concept Testing</SlideHeading>
        <NumberedGrid
          items={[
            "Product teams increasingly prompt large language models to simulate early customer reactions to new product concepts, feature bundles, and price tiers.",
            <><Term>Synthetic concept screening</Term> accelerates early ideation by surfacing obvious messaging ambiguities or missing use-case objections in minutes.</>,
            "However, LLM-simulated consumers exhibit systematic rationality, framing, and cultural skews relative to real human buyers spending their own money (Wadi & Ma, 2026).",
            <>Disciplined innovation teams treat synthetic feedback strictly as a <Term>hypothesis generator</Term> and validate final willingness to pay with real target customers.</>,
          ]}
        />
      </Slide>

      <PartSlide
        id="part-5-measuring-innovation-performance-and-kill-discipline"
        n={5}
        title="Measuring Innovation Performance and Kill Discipline"
        lines={[
          "Innovation strategy fails just as badly from refusing to terminate zombie projects as from underfunding bold ideas.",
          "Sunk-cost bias and executive ego routinely keep underperforming launches alive for years, starving higher-potential bets.",
        ]}
      />

      <Slide id="leading-innovation-metrics-and-pre-committed-kill-criteria" border className="!py-8" exercise={exercise["leading-innovation-metrics-and-pre-committed-kill-criteria"]}>
        <SlideHeading>Leading Innovation Metrics and Pre-Committed Kill Criteria</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Evaluating early radical innovations on Year 1 accounting profit kills breakthroughs prematurely, whereas judging mature extensions only on sign-ups excuses cash burn.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P><Term>Horizon-matched metrics</Term> evaluate early ventures on validated learning: problem urgency, pilot conversion, 90-day cohort retention, and unit CAC payback.</P></Ruled>
          <Ruled><P><Term>Pre-committed kill criteria</Term> set explicit continuation thresholds before launch, removing personal stigma from shutting down or pivoting weak bets.</P></Ruled>
          <Ruled><P>Reallocating engineers and marketing capital promptly from halted pilots into winning launches compounds portfolio return on R&amp;D.</P></Ruled>
        </div>
      </Slide>

      <Slide id="cross-functional-alignment-between-r-d-and-marketing" border className="!py-8">
        <SlideHeading>Cross-Functional Alignment Between R&amp;D and Marketing</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Isolating engineering from marketing produces technically impressive inventions searching in vain for a customer willing to pay for them.</P></Ruled>
            <Ruled><P>Conversely, letting short-term sales requests dictate the entire R&amp;D roadmap traps the firm in narrow one-off customizations for loud existing clients.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>High-performing innovators pair product marketers and engineers during early customer discovery to validate willingness to pay before freezing specifications.</P></Ruled>
            <Ruled><P><Term>Joint accountability</Term> for post-launch cohort adoption aligns technical feasibility with commercial positioning from concept to scale.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="speed-to-market-versus-pioneer-burnout" border className="!py-8">
        <SlideHeading>Speed-to-Market Versus Pioneer Burnout</SlideHeading>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-4"
          className="[&_p]:!text-[1.12rem]"
          items={[
            <>Business folklore often exaggerates <Term>first-mover advantage</Term>, overlooking how frequently early pioneers burn capital educating skeptical markets and debugging early technology.</>,
            <><Term>Fast followers</Term> such as Google in search and Apple in smartphones overtook early pioneers by entering with superior usability, ecosystem scale, and distribution.</>,
            "True first-mover advantage endures only when early entry locks up patents, scarce inputs, high switching costs, or decisive network effects before followers arrive.",
            "Launch timing therefore balances early learning and standard-setting benefits against readiness of the whole-product customer experience.",
          ]}
        />
      </Slide>

      <Slide id="discussion-evaluating-defensibility-for-an-ai-legal-contract-startup" border className="!py-8">
        <SlideHeading>Discussion: Evaluating Defensibility for an AI Legal-Contract Startup</SlideHeading>
        <Discussion
          scenario={"Two law-school graduates have built a fast-growing web app that summarizes commercial real-estate leases using a third-party LLM API, reaching $1.5 million in annual recurring revenue among small law firms. Now Microsoft, Thomson Reuters, and three venture-backed rivals are launching lease-review features."}
          question={"What prevents this startup from becoming a commoditized thin wrapper within eighteen months, and what specific workflow integrations, proprietary outcome datasets, and beachhead positioning could give it a durable moat?"}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-3"
          className=""
          items={[
            "Innovation portfolios balance core incremental improvements, adjacent expansions, and radical market-creating bets so short-term maintenance never starves long-term renewal.",
            "Crossing the technology adoption chasm requires concentrating on a single beachhead segment with a complete whole-product solution before scaling horizontally.",
            "Two-sided platforms and network markets exhibit increasing returns when direct or indirect network effects are global and multi-homing is costly, requiring deliberate cold-start seeding strategies.",
            "Servitization transforms one-time hardware transactions into recurring outcome-based relationships aligned around uptime, telemetry data, and high switching barriers.",
            "In AI-native categories where foundation models are widely accessible via API, durable advantage resides in proprietary data feedback loops, deep workflow integration, and trusted enterprise distribution.",
            "Stage-appropriate validation metrics and pre-committed kill criteria prevent sunk-cost zombie projects while giving genuine breakthroughs room to mature.",
          ]}
        />
      </Slide>
    </SlideDeck>
  );
}
