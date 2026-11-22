"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { AgentDealLab, EvcWaterfall, FencedDemand, PriceWaterfall, PricingApproaches } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const STACK = "grid content-start gap-4";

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

function Sandwich({ top, plate, bottom }: { top: React.ReactNode[]; plate: React.ReactNode; bottom: React.ReactNode[] }) {
  const row = (items: React.ReactNode[]) => (
    <div className={`grid w-full gap-x-10 gap-y-4 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
      {items.map((line, i) => (
        <Ruled key={i}><P className={items.length > 1 ? "" : "!max-w-[80ch]"}>{line}</P></Ruled>
      ))}
    </div>
  );
  return (
    <>
      {row(top)}
      <Plate className="mx-auto my-5 max-w-[52rem]">{plate}</Plate>
      {row(bottom)}
    </>
  );
}

export default function Week7Page() {
  return (
    <SlideDeck label="Week 7">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 7: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Strategic Pricing, Value Capture, and Competitive Bidding</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Pricing is the primary lever of value capture, translating differentiated product and brand investments into profit margins without triggering destructive price wars.
        </p>
      </Slide>

      <Slide id="the-profit-leverage-of-strategic-pricing" border className="!py-8">
        <SlideHeading>The Profit Leverage of Strategic Pricing</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Product development, manufacturing, distribution, and marketing communications all require cash outflows to create value. <Term>Pricing</Term> is the single marketing mix decision that captures revenue directly.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Because a pure price improvement flows straight to operating profit without raising variable unit costs, small pricing errors or improvements exert massive <Term>profit leverage</Term>.</P></Ruled>
          <Ruled><P>For an enterprise earning a 10 percent operating margin on $100 million in revenue, a 1 percent improvement in realized net price (holding volume constant) lifts operating profit by 10 percent, typically outperforming a 1 percent gain in unit volume.</P></Ruled>
          <Ruled><P>Despite this leverage, many firms default to simplistic rules of thumb that systematically leave value on the table or provoke ruinous competitive discounting.</P></Ruled>
        </div>
      </Slide>

      <Slide id="why-cost-plus-and-blind-competitor-matching-fail" border className="!py-6" exercise={exercise["why-cost-plus-and-blind-competitor-matching-fail"]}>
        <SlideHeading className="!mb-5">Why Cost-Plus and Blind Competitor-Matching Fail</SlideHeading>
        <Sandwich
          top={[
            <><Term>Cost-plus pricing</Term> calculates variable and allocated fixed cost per unit and adds a standard percentage markup.</>,
            <>In differentiated categories, cost-plus underprices high-value innovations (giving away R&amp;D upside), while in weak-demand downturns, allocating fixed overhead across fewer units absurdly recommends raising prices!</>,
          ]}
          plate={<PricingApproaches />}
          bottom={[
            <><Term>Blind competitor-based pricing</Term> cedes strategic control to rivals who may have different cost structures, loss-leader goals, or inferior product quality.</>,
            <>Strategic <Term>value-based pricing</Term> uses unit cost strictly as the economic floor, customer perceived economic value as the ceiling, and competitor prices as the reference anchor.</>,
          ]}
        />
      </Slide>

      <PartSlide
        id="part-1-economic-value-to-the-customer-evc"
        n={1}
        title="Economic Value to the Customer (EVC)"
        lines={[
          "Quantifying what an offering is actually worth to a specific segment in dollars is the foundation of value-based pricing in both B2C and B2B markets.",
          <><Term>Economic Value to the Customer (EVC)</Term> decomposes maximum willingness to pay into objective reference and differentiation components.</>,
        ]}
      />

      <Slide id="calculating-economic-value-to-the-customer" border className="!py-6" exercise={exercise["calculating-economic-value-to-the-customer"]}>
        <SlideHeading className="!mb-5">Calculating Economic Value to the Customer</SlideHeading>
        <Sandwich
          top={[
            <>Step 1 identifies the customer&apos;s next-best competitive alternative and records its price as the <Term>Reference Value</Term> (<i>P</i><sub>ref</sub>).</>,
            <>Step 2 quantifies <Term>Positive Differentiation Value</Term>: the monetary savings (lower defect rates, reduced fuel consumption, fewer staff hours) or incremental revenue plus psychological utility generated over the rival baseline.</>,
          ]}
          plate={<EvcWaterfall />}
          bottom={[
            <>Step 3 subtracts <Term>Negative Differentiation Value</Term>: any additional training, integration, maintenance, or switching costs required to use the firm&apos;s offering.</>,
            <>Total EVC equals Reference Value plus Net Differentiation Value. To induce customers to switch, the firm sets its price comfortably below total EVC, sharing net differentiation value between customer surplus and firm margin.</>,
          ]}
        />
      </Slide>

      <Slide id="communicating-value-versus-cutting-price" border className="!py-8">
        <SlideHeading>Communicating Value Versus Cutting Price</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>When prospects object that a differentiated offering costs too much, either true EVC is low for that segment or perceived value lags true EVC.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Slashing price when buyers simply underestimate lifecycle savings permanently destroys margin without fixing the communication gap.</P></Ruled>
          <Ruled><P>Value calculators, durability benchmarks, and performance guarantees raise perceived value toward true EVC without sacrificing list price.</P></Ruled>
          <Ruled><P>Sales teams trained to quantify dollar savings defend margin far more effectively than reps authorized to discount at the first objection.</P></Ruled>
        </div>
      </Slide>

      <Slide id="psychological-reference-prices-and-framing-effects" border className="!py-8">
        <SlideHeading>Psychological Reference Prices and Framing Effects</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Buyers rarely evaluate a price in isolation: they judge it relative to internal memory <Term>reference prices</Term> and external contextual anchors.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Adding a premium third tier on a pricing page makes the middle tier appear reasonable through the <Term>compromise effect</Term>.</P></Ruled>
          <Ruled><P>Subscription flat fees decouple individual usage occasions from the psychological pain of paying on a per-transaction meter.</P></Ruled>
          <Ruled><P>Ethical price framing highlights genuine comparative value without fabricating artificial strike-through prices or deceptive urgency timers.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-2-price-customization-and-segmentation-fences"
        n={2}
        title="Price Customization and Segmentation Fences"
        lines={[
          "Because willingness to pay varies sharply across customer segments, charging one uniform price either forfeits budget volume or leaves high-end surplus uncaptured.",
          "Strategic price structures capture heterogeneous value legally and fairly through self-selection fences.",
        ]}
      />

      <Slide id="price-fences-versioning-and-two-part-tariffs" border className="!py-6" exercise={exercise["price-fences-versioning-and-two-part-tariffs"]}>
        <SlideHeading className="!mb-5">Price Fences, Versioning, and Two-Part Tariffs</SlideHeading>
        <Sandwich
          top={[
            <>A <Term>price fence</Term> is an observable rule, configuration, or timing condition that separates high-value buyers from price-sensitive buyers without arbitrage.</>,
            <>Examples include advance-purchase versus flexible airline fares, student rates, and Good-Better-Best software tiers separating enterprise compliance features.</>,
          ]}
          plate={<FencedDemand />}
          bottom={[
            <><Term>Two-part tariffs</Term> combine a fixed platform fee with a variable per-unit usage charge, such as warehouse club memberships or cloud API billing.</>,
            <>Well-designed fences feel fair to customers because higher price tiers correspond to visibly greater flexibility, capacity, or business protection.</>,
          ]}
        />
      </Slide>

      <Slide id="choosing-value-metrics-that-scale-with-buyer-benefit" border className="!py-8">
        <SlideHeading>Choosing Value Metrics That Scale With Buyer Benefit</SlideHeading>
        <NumberedGrid
          items={[
            <>A <Term>value metric</Term> is the specific unit by which a vendor charges for its product, such as per user seat, per gigabyte, or per processed order.</>,
            "Poor value metrics misalign price with realized benefit, forcing small users out while letting massive enterprise power users pay trivial fees.",
            "Charging enterprise software per active seat or payment platforms per dollar processed scales revenue automatically as the client's business grows.",
            "Effective value metrics are easy for buyers to predict before purchase, verifiable by both parties, and directly correlated with economic value created.",
          ]}
        />
      </Slide>

      <Slide id="mixed-bundling-and-price-waterfall-leakage" border className="!py-6" exercise={exercise["mixed-bundling-and-price-waterfall-leakage"]}>
        <SlideHeading className="!mb-5">Mixed Bundling and Price Waterfall Leakage</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>Pure bundling</Term> sells multiple products strictly together, whereas <Term>mixed bundling</Term> offers items both individually and as a discounted package.</P></Ruled>
          <Ruled><P>Mixed bundling raises profit when segments hold negatively correlated reservation prices across individual components of the suite.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[52rem]"><PriceWaterfall /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>In execution, auditing the <Term>pocket price waterfall</Term> tracks off-invoice rebates, cash-term discounts, free freight exceptions, and sales-rep overrides.</P></Ruled>
          <Ruled><P>Compensating sales reps on realized pocket margin rather than gross invoice revenue plugs hidden margin leakage quickly.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-designing-pricing-tiers-for-an-industrial-iot-water-monitoring-system" border className="!py-8">
        <SlideHeading>Discussion: Designing Pricing Tiers for an Industrial IoT Water-Monitoring System</SlideHeading>
        <Discussion
          scenario={"A cleantech firm manufactures smart leak-detection valves for commercial buildings. Luxury downtown office towers save an average of $85,000 per prevented flood event and demand 24/7 insurance-certified monitoring, whereas municipal school boards have tight capital budgets and mainly want basic weekend shutoff alerts. Unit hardware cost is $600 per building."}
          question={"Construct a fenced pricing architecture across hardware, software monitoring tiers, and guarantees that profitably serves both segments without allowing luxury office managers to buy the municipal budget tier."}
        />
      </Slide>

      <PartSlide
        id="part-3-price-wars-and-promotional-discipline"
        n={3}
        title="Price Wars and Promotional Discipline"
        lines={[
          "Few strategic blunders destroy industry shareholder value faster than an accidental price war.",
          "Knowing when a rival's discount can be ignored, isolated, or countered through non-price levers separates disciplined strategists from reactive managers.",
        ]}
      />

      <Slide id="diagnosing-and-defusing-price-wars" border className="!py-8" exercise={exercise["diagnosing-and-defusing-price-wars"]}>
        <SlideHeading>Diagnosing and Defusing Price Wars</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P><Term>Price wars</Term> frequently erupt from excess industry capacity, commodity undifferentiation, market-share obsession, or misread rival promotions.</P></Ruled>
            <Ruled><P>Matching a discount across an incumbent&apos;s large installed base sacrifices margin on loyal customers who never intended to switch.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Non-price responses</Term> preserve flagship pricing by unbundling a narrow fighter tier or adding service guarantees and multi-year loyalty credits.</P></Ruled>
            <Ruled><P>Signaling firm cost efficiency and selective resolve discourages cash-strapped rivals from escalating predatory discounting.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="break-even-volume-analysis-before-changing-price" border className="!py-8">
        <SlideHeading>Break-Even Volume Analysis Before Changing Price</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Before approving any price cut or increase, strategists compute the <Term>break-even sales change</Term> required to hold total contribution dollars constant.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Under a 30 percent contribution margin, a 10 percent price cut reduces unit dollar margin by one-third, requiring a 50 percent volume jump just to break even.</P></Ruled>
          <Ruled><P>Conversely, under the same 30 percent margin, a 10 percent price increase maintains total profit even if unit volume falls by up to 25 percent.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Explicit break-even math frequently reveals that defending differentiated value beats chasing low-margin volume through reactive discounts.</p>
      </Slide>

      <Slide id="trade-and-consumer-promotional-discipline" border className="!py-8">
        <SlideHeading>Trade and Consumer Promotional Discipline</SlideHeading>
        <NumberedGrid
          items={[
            "Temporary price promotions are intended to induce product trial among new buyers or clear seasonal inventory, yet chronic discounting trains customers to become deal-prone.",
            <>Frequent 30-percent-off weekend sales lower buyers&apos; internal reference price, causing regular full-price periods to look overpriced and inducing loyal customers to stockpile (&quot;forward buy&quot;) only during sale weeks.</>,
            "In B2B and grocery channels, poorly structured trade promotions allow wholesalers to buy extra truckloads during a two-week discount window and resell or divert that inventory at full margin later without passing savings to end consumers.",
            <><Term>Scan-back promotions</Term> (rebating retailers strictly on verified point-of-sale units sold to end shoppers during the window) align promotional spend with genuine consumer sell-through.</>,
          ]}
        />
      </Slide>

      <PartSlide
        id="part-4-value-capture-and-pricing-in-agent-mediated-markets"
        n={4}
        title="Value Capture and Pricing in Agent-Mediated Markets"
        lines={[
          "Digital pricing strategy increasingly operates in an environment where seller-side pricing algorithms interact with buyer-side AI shopping and procurement agents.",
          "Both promotional framing and price transparency face new rules under delegated evaluation.",
        ]}
      />

      <Slide id="landed-price-transparency-versus-drip-pricing" border className="!py-8">
        <SlideHeading>Landed-Price Transparency Versus Drip Pricing</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>&quot;<Term>Drip pricing</Term>&quot; advertises an artificially low headline price to win initial human clicks and reveals mandatory resort fees, platform service fees, or steep shipping charges only at the final checkout screen.</P></Ruled>
          <Ruled><P>Beyond facing strict regulatory bans under deceptive-pricing laws in Canada, the US, and the EU, drip pricing fails strategically when AI agents calculate total all-in landed cost across competitors upfront.</P></Ruled>
          <Ruled><P>Transparent all-in pricing builds trust with both human buyers and agentic evaluators programmed to penalize hidden checkout surcharges.</P></Ruled>
        </div>
      </Slide>

      <Slide id="how-ai-shopping-agents-respond-to-price-anchors-and-promotional-cues" border className="!py-6" exercise={exercise["how-ai-shopping-agents-respond-to-price-anchors-and-promotional-cues"]}>
        <SlideHeading className="!mb-5">How AI Shopping Agents Respond to Price Anchors and Promotional Cues</SlideHeading>
        <Sandwich
          top={[
            <>Economic intuition might suggest that LLM-based shopping agents behave like pure homo economicus calculators completely immune to behavioral pricing framing.</>,
          ]}
          plate={<AgentDealLab />}
          bottom={[
            <>Controlled behavioral experiments on commercial LLMs acting as surrogate consumers reveal <Term>bounded algorithmic rationality</Term>: while agents compare unit prices far faster than humans, they still exhibit measurable sensitivity to strike-through reference-price anchors, just-below pricing ($99 versus $100), and promotional deal badges depending on prompt instructions and reasoning modes (Wadi &amp; Ma, 2026).</>,
            <>Strategists therefore cannot assume AI agents ignore value framing, nor can they rely on deceptive fake reference anchors that structured historical price trackers instantly flag.</>,
          ]}
        />
      </Slide>

      <Slide id="algorithmic-pricing-competition-and-tacit-collusion-risks" border className="!py-8">
        <SlideHeading>Algorithmic Pricing Competition and Tacit Collusion Risks</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>When multiple competitors deploy reinforcement-learning or rule-based dynamic pricing algorithms in the same marketplace, two opposite pathologies can emerge.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Poorly constrained beat-the-lowest-price bots can trigger <Term>flash price crashes</Term> within minutes, wiping out category margins overnight.</P></Ruled>
          <Ruled><P>Conversely, self-learning algorithms interacting repeatedly can learn to punish price cuts and sustain supracompetitive prices without explicit human communication (<Term>tacit algorithmic collusion</Term>), drawing intense antitrust investigation and executive liability.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Responsible pricing governance enforces hard margin floors, ethical fairness caps (avoiding exploitative surge pricing during emergencies), and regular pricing-audit logs.</p>
      </Slide>

      <PartSlide
        id="part-5-legal-and-ethical-boundaries-of-pricing-strategy"
        n={5}
        title="Legal and Ethical Boundaries of Pricing Strategy"
        lines={[
          "Aggressive value capture must operate strictly within competition law and stakeholder fairness norms.",
          "Perceived price unfairness can destroy decades of relational brand equity in days.",
        ]}
      />

      <Slide id="competition-law-and-perceived-fairness-constraints" border className="!py-8" exercise={exercise["competition-law-and-perceived-fairness-constraints"]}>
        <SlideHeading>Competition Law and Perceived Fairness Constraints</SlideHeading>
        <NumberedGrid
          items={[
            <><Term>Horizontal price fixing</Term> among competitors regarding prices, discounts, credit terms, or bid rotation is a criminal offense under competition statutes.</>,
            <><Term>Predatory pricing</Term> occurs when a dominant firm prices below avoidable cost to eliminate rivals and recoup monopoly margins later.</>,
            <><Term>Deceptive reference pricing</Term> advertises inflated &quot;regular&quot; prices at which substantial volume was never genuinely sold, triggering heavy statutory fines.</>,
            <><Term>Dual entitlement</Term> norms show buyers accept cost-driven price increases far more readily than opportunistic surge markups during emergencies.</>,
          ]}
        />
      </Slide>

      <Slide id="managing-price-increases-without-destroying-trust" border className="!py-8">
        <SlideHeading>Managing Price Increases Without Destroying Trust</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Input inflation and product improvements periodically require raising prices, yet abrupt unannounced hikes trigger vocal customer backlash.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Pairing a price adjustment with tangible product enhancements or expanded service allowances reinforces perceived fairness.</P></Ruled>
          <Ruled><P><Term>Grandfathering</Term> long-tenured cohorts for a transition period or offering multi-year lock-in renewals rewards loyalty while resetting list prices for new buyers.</P></Ruled>
          <Ruled><P>Providing clear advance notice and transparent explanations preserves relational trust across both consumer and enterprise accounts.</P></Ruled>
        </div>
      </Slide>

      <Slide id="vertical-price-governance-resale-and-map-policies" border className="!py-8">
        <SlideHeading>Vertical Price Governance: Resale and MAP Policies</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Manufacturers selling through independent retailers face margin erosion when online discounters use flagship products as advertised loss leaders.</P></Ruled>
            <Ruled><P>Competition laws across jurisdictions strictly regulate <Term>vertical resale price maintenance</Term> agreements that dictate minimum transaction prices.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Lawfully structured <Term>Minimum Advertised Price (MAP)</Term> policies and unilateral dealer selection rules help protect full-service retail partners from destructive free-riding.</P></Ruled>
            <Ruled><P>Marketing leaders partner closely with competition counsel whenever designing dealer rebate, co-op advertising, or pricing guidelines.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="discussion-responding-to-a-competitors-aggressive-saas-price-cut" border className="!py-8">
        <SlideHeading>Discussion: Responding to a Competitor&apos;s Aggressive SaaS Price Cut</SlideHeading>
        <Discussion
          scenario={"Your enterprise HR analytics software sells at $24 per employee per month with an 80 percent contribution margin and 92 percent annual retention. A venture-funded rival with a 15 percent market share just announced a \"Switch & Save 40%: $14.40 per employee\" campaign aimed directly at your mid-market customers."}
          question={"Calculate your break-even volume hurdle if you cut price to $14.40 across your entire customer base, explain why that move destroys value, and formulate a targeted defense combining fenced multi-year renewal credits, ROI documentation, and modular packaging."}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Because price changes flow directly to operating income without variable cost increases, strategic pricing is the single highest-leverage driver of value capture.",
            "Economic Value to the Customer (EVC) anchors price between the unit-cost floor and the net differentiation ceiling relative to the buyer's next-best competitive alternative.",
            "Segmented price fences (Good-Better-Best versioning, usage metrics, two-part tariffs, and mixed bundling) capture heterogeneous willingness to pay while disciplined waterfall audits plug off-invoice margin leaks.",
            "Matching rival price cuts across an incumbent's installed base imposes steep break-even volume hurdles. Targeted non-price value enhancements or isolated fighter tiers protect core margins.",
            "In agent-mediated commerce, transparent landed pricing wins objective comparisons, while managers must still account for bounded agentic sensitivity to reference cues and govern dynamic pricing algorithms against flash crashes and collusion risks.",
            "Sustainable pricing respects competition statutes, truthful reference-price rules, and customer fairness norms.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
