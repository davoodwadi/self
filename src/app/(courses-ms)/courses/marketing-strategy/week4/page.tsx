"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { AgentBenchmark, CompetitiveRings, DisruptionPaths, EntryTree, FiveForces, PayoffLab } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const STACK = "grid content-start gap-4";
const FIGURE_SPLIT = "grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12";
/** A split that gives a wide figure the larger column, on the left or the right. */
const FIGURE_LEFT = "grid w-full items-center gap-8 lg:grid-cols-[6fr_5fr] lg:gap-12";
const FIGURE_RIGHT = "grid w-full items-center gap-8 lg:grid-cols-[5fr_6fr] lg:gap-12";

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

function NumberedGrid({ items, cols = "md:grid-cols-2", large = true }: { items: React.ReactNode[]; cols?: string; large?: boolean }) {
  return (
    <ol className={`grid w-full gap-x-10 gap-y-6 ${cols} ${large ? LARGE : ""}`}>
      {items.map((line, i) => (
        <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
      ))}
    </ol>
  );
}

export default function Week4Page() {
  return (
    <SlideDeck label="Week 4">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 4: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Competitive Analysis, Sustainable Advantage, and Market Reaction</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Because competitors inevitably imitate or counter profitable moves, durable performance requires customer-based market definition, structural isolating mechanisms, and forward-looking reaction analysis.
        </p>
      </Slide>

      <Slide id="competitive-myopia-and-the-red-queen-effect" border className="!py-8">
        <SlideHeading>Competitive Myopia and the Red Queen Effect</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none"><Term>Principle 3</Term> of marketing strategy states that all competitors react whenever a firm captures attractive margins or market share.</P></Ruled>
          <div className={TWO}>
            <Ruled><P>In evolutionary biology, the <Term>Red Queen effect</Term> describes environments where an organism must run faster merely to stay in the same place because rivals co-evolve alongside it.</P></Ruled>
            <Ruled><P>In markets, an operational improvement that any rival can buy from the same vendor (such as standard ad-bidding software or generic AI copywriting) raises the industry baseline for customers without raising long-term industry profits.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Strategic advantage comes only from asymmetric positions and isolating mechanisms that competitors cannot replicate quickly or economically.</P></Ruled>
        </div>
      </Slide>

      <Slide id="defining-the-competitive-arena-from-the-customers-perspective" border className="!py-6" exercise={exercise["defining-the-competitive-arena-from-the-customers-perspective"]}>
        <SlideHeading className="!mb-5">Defining the Competitive Arena From the Customer&apos;s Perspective</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Competitive myopia</Term> occurs when managers define competitors narrowly by manufacturing technology or industry code rather than by the customer problem solved.</P></Ruled>
            <Ruled><P><Term>Product-form competitors</Term> offer nearly identical specifications to the same target segment, such as Coca-Cola Zero Sugar and Pepsi Zero Sugar.</P></Ruled>
            <Ruled><P><Term>Category competitors</Term> offer alternative variations within the broader product category, such as sparkling water, iced tea, and energy drinks.</P></Ruled>
            <Ruled><P><Term>Generic and budget competitors</Term> satisfy the underlying need through different mechanisms, such as video conferencing substituting for short-haul business flights.</P></Ruled>
          </div>
          <div className="grid content-start gap-5">
            <Plate><CompetitiveRings /></Plate>
            <Ruled><P>Cross-price elasticity, brand-switching panels, and customer usage interviews reveal which alternatives genuinely contest the firm&apos;s revenue.</P></Ruled>
          </div>
        </div>
      </Slide>

      <PartSlide
        id="part-1-industry-structure-and-isolating-mechanisms"
        n={1}
        title="Industry Structure and Isolating Mechanisms"
        lines={[
          "Firm profitability depends jointly on the structural attractiveness of the arena in which the firm competes and the firm's sustainable advantage relative to rivals inside that arena.",
          "Industrial organization economics and the resource-based view supply complementary lenses for diagnosing both forces.",
        ]}
      />

      <Slide id="industry-profit-pools-and-porters-five-forces" border className="!py-6" exercise={exercise["industry-profit-pools-and-porters-five-forces"]}>
        <SlideHeading className="!mb-5">Industry Profit Pools and Porter&apos;s Five Forces</SlideHeading>
        <div className={FIGURE_LEFT}>
          <Plate><FiveForces /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P>Intensity of <Term>incumbent rivalry</Term> rises when industry growth is slow, fixed costs are high, products are undifferentiated, and exit barriers keep excess capacity in the market.</P></Ruled>
            <Ruled><P>Threat of new entrants depends on economies of scale, capital requirements, regulatory licensing, brand loyalty, and access to distribution channels.</P></Ruled>
            <Ruled><P>Threat of substitutes caps industry pricing ceilings whenever alternative technologies satisfy the same buyer need at an improving price-performance ratio.</P></Ruled>
            <Ruled><P>Bargaining power of buyers and suppliers squeezes industry margins when concentrated counterparties can credibly threaten backward or forward integration.</P></Ruled>
            <Ruled><P>Mapping an industry&apos;s <Term>profit pool</Term> across value-chain stages often shows that a narrow bottleneck layer captures 70 percent of profits while adjacent layers earn commodity returns.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="resource-based-view-and-isolating-mechanisms" border className="!py-8">
        <SlideHeading>Resource-Based View and Isolating Mechanisms</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Within the same industry, top-quartile and bottom-quartile firms frequently differ in operating margin by more than twenty percentage points.</P></Ruled>
            <Ruled><P>Under the <Term>Resource-Based View (RBV)</Term>, sustained advantage stems from resources and capabilities that are Valuable, Rare, Inimitable, and Organizationally embedded (VRIO).</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Isolating mechanisms</Term> are the concrete economic barriers that prevent rivals from copying a successful strategy: patents, proprietary data, causal ambiguity, time-compression diseconomies, network effects, and high buyer switching costs.</P></Ruled>
            <Ruled><P><Term>Time-compression diseconomies</Term> explain why a crash spending blitz rarely buys instant brand trust or B2B channel loyalty: crash-spending $50 million in one month produces far less cumulative trust than investing $10 million annually over five years.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="cost-differentiation-and-dual-advantage" border className="!py-8" exercise={exercise["cost-differentiation-and-dual-advantage"]}>
        <SlideHeading>Cost, Differentiation, and Dual Advantage</SlideHeading>
        <NumberedGrid
          items={[
            <>A <Term>cost-leadership advantage</Term> enables a firm to earn superior margins at industry-average prices or win volume cleanly at lower prices through scale economies, process learning curves, and lean design.</>,
            <>A <Term>differentiation advantage</Term> enables a firm to command a price premium (or higher loyalty at equal price) that exceeds the extra cost incurred to deliver superior performance, design, or service.</>,
            <><Term>Focus strategies</Term> apply either cost leadership or differentiation within a narrow geographic, demographic, or vertical B2B niche that broad-line incumbents serve poorly.</>,
            <>Digital platforms and modular software occasionally achieve <Term>dual advantage</Term> when high fixed software investment yields superior user personalization alongside near-zero marginal unit cost at scale.</>,
          ]}
        />
      </Slide>

      <PartSlide
        id="part-2-anticipating-competitor-reactions-with-game-theory"
        n={2}
        title="Anticipating Competitor Reactions With Game Theory"
        lines={[
          "A marketing move that looks profitable assuming static competitor prices often turns value-destructive once rivals retaliate.",
          <><Term>Game theory</Term> provides a disciplined framework for thinking forward and reasoning backward from competitors&apos; incentives.</>,
        ]}
      />

      <Slide id="simultaneous-pricing-traps-and-the-prisoners-dilemma" border className="!py-6" exercise={exercise["simultaneous-pricing-traps-and-the-prisoners-dilemma"]}>
        <SlideHeading className="!mb-5">Simultaneous Pricing Traps and the Prisoner&apos;s Dilemma</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <div className="grid content-start gap-3">
            <Ruled><P>Consider two duopolists with loyal core segments and a shared pool of price-sensitive switchers: if one cuts price unilaterally, it steals switchers and boosts short-term profit, but if both cut price, market shares stay unchanged at permanently lower margins.</P></Ruled>
            <Ruled><P>In a single-period <Term>Prisoner&apos;s Dilemma</Term>, cutting price is a dominant strategy for each firm individually even though mutual restraint maximizes joint profit.</P></Ruled>
            <Ruled><P>In repeated market interactions, however, firms weigh short-term market-share gains from undercutting against the discounted long-term margin loss of triggering protracted retaliation.</P></Ruled>
            <Ruled><P>Transparent prices, symmetric cost structures, and patient management horizons sustain price discipline, whereas cash-strapped challengers or opaque B2B secret rebates destabilize markets.</P></Ruled>
          </div>
          <Plate><PayoffLab /></Plate>
        </div>
      </Slide>

      <Slide id="sequential-moves-credible-commitments-and-market-signaling" border className="!py-6">
        <SlideHeading className="!mb-5">Sequential Moves, Credible Commitments, and Market Signaling</SlideHeading>
        <div className={FIGURE_LEFT}>
          <Plate><EntryTree /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P>In sequential games, strategists solve by <Term>backward induction</Term>: looking ahead to each rival&apos;s optimal final response and working backward to choose today&apos;s best initial move.</P></Ruled>
            <Ruled><P>A threat or promise influences competitor behavior only if it is <Term>credible</Term>, meaning that carrying it out will actually be in the firm&apos;s self-interest if challenged.</P></Ruled>
            <Ruled><P>Building irreversible specialized capacity, signing long-term exclusive supply contracts, or publishing most-favored-customer price guarantees can act as credible commitments that deter entry or aggressive undercutting.</P></Ruled>
            <Ruled><P><Term>Market signaling</Term> communicates intentions legally through public announcements, advance product previews, selective test-market responses, and executive commentary on strategic priorities.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="multi-market-contact-and-mutual-forbearance" border className="!py-8">
        <SlideHeading>Multi-Market Contact and Mutual Forbearance</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Competitors frequently encounter one another across multiple geographic regions, product categories, or customer tiers simultaneously.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P><Term>Multi-market contact</Term> creates <Term>mutual forbearance</Term> when Firm A restrains from attacking Firm B&apos;s core profit sanctuary in Market 1 because Firm B can retaliate painfully inside Firm A&apos;s core profit sanctuary in Market 2.</P></Ruled>
          <Ruled><P>Conversely, attacking a focused single-product challenger on price is doubly costly for a large incumbent: the incumbent sacrifices margin across its huge existing volume while the small challenger loses little on its tiny base.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-responding-to-a-low-cost-private-label-entrant" border className="!py-8">
        <SlideHeading>Discussion: Responding to a Low-Cost Private-Label Entrant</SlideHeading>
        <Discussion
          scenario={"A national premium laundry-detergent manufacturer holds 38 percent market share at $16 per bottle with a 55 percent gross margin. The country's largest grocery chain has just launched an $9 store-brand equivalent placed directly beside the national brand on every shelf."}
          question={"Trace the financial and competitive consequences of three options: (a) cutting the flagship brand's price to $11 nationwide, (b) launching a separate $9.50 fighter brand, or (c) holding price while accelerating concentrated cold-water formulation upgrades and co-marketing. Which path protects long-term profit best?"}
        />
      </Slide>

      <PartSlide
        id="part-3-disruptive-innovation-and-incumbent-defense"
        n={3}
        title="Disruptive Innovation and Incumbent Defense"
        lines={[
          "The deadliest competitive threats rarely come from familiar peers copying the incumbent's playbook. They come from asymmetric entrants operating under a different business model.",
          "Understanding why rational incumbents hesitate allows strategists to design effective counter-strategies.",
        ]}
      />

      <Slide id="asymmetric-motivation-and-disruptive-entry" border className="!py-6" exercise={exercise["asymmetric-motivation-and-disruptive-entry"]}>
        <SlideHeading className="!mb-5">Asymmetric Motivation and Disruptive Entry</SlideHeading>
        <div className={FIGURE_RIGHT}>
          <div className="grid content-start gap-3">
            <Ruled><P>In Christensen&apos;s disruption framework, incumbents rationally prioritize <Term>sustaining innovations</Term> that raise performance and margins for their most demanding, profitable enterprise customers.</P></Ruled>
            <Ruled><P><Term>Disruptive entrants</Term> start at the low end or in a non-consumption niche with a simpler, cheaper, initially inferior offering that incumbents&apos; best customers reject.</P></Ruled>
            <Ruled><P>Because walking away from low-margin entry-level buyers initially raises the incumbent&apos;s blended profit margin, incumbent executives experience <Term>asymmetric motivation</Term> to cede the foothold.</P></Ruled>
            <Ruled><P>As the disruptor improves quality along a steeper technological trajectory, it eventually satisfies mainstream performance requirements at a structurally lower cost base.</P></Ruled>
          </div>
          <Plate><DisruptionPaths /></Plate>
        </div>
      </Slide>

      <Slide id="incumbent-defense-playbooks-preemption-fighter-brands-and-dual-business-models" border className="!py-8">
        <SlideHeading>Incumbent Defense Playbooks: Preemption, Fighter Brands, and Dual Business Models</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P><Term>Preemption</Term> blocks challenger momentum early by locking up scarce retail shelf space, industry integration standards, or underserved entry tiers.</P></Ruled>
          <Ruled><P>A <Term>fighter brand</Term> is a separate lower-priced offering launched to intercept price-sensitive switchers without discounting or tarnishing the flagship brand.</P></Ruled>
          <Ruled><P>When a disruptive technology requires fundamentally different unit economics or channels, incumbents often house the venture inside an <Term>autonomous unit</Term>.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Separating the disruptive unit protects it from legacy margin hurdles that would otherwise starve early-stage experimentation.</p>
      </Slide>

      <Slide id="evaluating-when-to-launch-a-fighter-brand" border className="!py-8">
        <SlideHeading>Evaluating When to Launch a Fighter Brand</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Many well-intentioned fighter brands destroy profit by cannibalizing high-margin flagship buyers faster than they win customers from discount rivals.</p>
        <div className="mt-8 w-full">
          <NumberedGrid
            cols="md:grid-cols-3"
            items={[
              "Before launching a fighter brand, strategists verify that its stripped-down design achieves a genuinely lower unit cost structure commensurate with its lower price.",
              "Clear product and channel fences must prevent loyal flagship buyers from trading down effortlessly to the discounted sister brand.",
              "Equally important, executives set explicit financial exit rules so an unprofitable fighter brand does not become a permanent drain on flagship R&D.",
            ]}
          />
        </div>
      </Slide>

      <PartSlide
        id="part-4-algorithmic-rivalry-and-competition-in-agent-mediated-markets"
        n={4}
        title="Algorithmic Rivalry and Competition in Agent-Mediated Markets"
        lines={[
          "Digital instrumentation and autonomous AI agents accelerate competitive interaction from quarterly planning cycles to sub-second algorithmic loops.",
          "Both competitor reaction speed and the nature of isolating mechanisms shift in algorithmic markets.",
        ]}
      />

      <Slide id="high-frequency-monitoring-and-automated-retaliation" border className="!py-8">
        <SlideHeading>High-Frequency Monitoring and Automated Retaliation</SlideHeading>
        <NumberedGrid
          items={[
            <>Online retailers and B2B distributors deploy automated scraping and <Term>repricing algorithms</Term> that detect and match rival price changes within minutes.</>,
            "Instantaneous price matching eliminates the temporary market-share windfall that historically tempted firms to initiate secret price cuts.",
            "Unchecked beat-the-rival pricing bots can trigger rapid downward price spirals that wipe out category profitability overnight.",
            "Sustainable differentiation in transparent digital markets therefore shifts away from list-price surprises toward proprietary bundles, service guarantees, and ecosystems.",
          ]}
        />
      </Slide>

      <Slide id="competing-when-ai-agents-benchmark-rivals-simultaneously" border className="!py-6" exercise={exercise["competing-when-ai-agents-benchmark-rivals-simultaneously"]}>
        <SlideHeading className="!mb-5">Competing When AI Agents Benchmark Rivals Simultaneously</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Historically, geographic distance, limited shelf space, and bounded human attention sheltered mediocre local incumbents from superior distant rivals.</P></Ruled>
          <Ruled><P>When buyers delegate search to an AI agent, every machine-readable competitor with reliable shipping enters the consideration set simultaneously (Wadi &amp; Ma, 2026).</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[56rem]"><AgentBenchmark /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Minor deficits in objective specifications, warranty length, delivery speed, or verified review scores become immediately visible in agent comparisons.</P></Ruled>
          <Ruled><P>Isolating mechanisms that endure under agentic benchmarking include patented performance advantages, network effects, verified reputation, and workflow switching costs.</P></Ruled>
        </div>
      </Slide>

      <Slide id="defensible-moats-under-algorithmic-transparency" border className="!py-8">
        <SlideHeading>Defensible Moats Under Algorithmic Transparency</SlideHeading>
        <div className={`grid w-full gap-6 ${LARGE}`}>
          <div className={TWO}>
            <Ruled><P>Competitive shelters built on consumer search friction, confusing fee schedules, or regional obscurity erode fastest as AI market comparison spreads.</P></Ruled>
            <Ruled><P>Conversely, proprietary physical performance, exclusive supply inputs, and regulated safety certifications cannot be replicated by software imitators.</P></Ruled>
          </div>
          <div className={TWO}>
            <Ruled><P>Deep integration into household routines or enterprise software workflows raises procedural switching costs above minor unit-price gaps.</P></Ruled>
            <Ruled><P>Auditing each product line to separate genuine VRIO advantages from fragile <Term>information-friction shelters</Term> prepares the portfolio for algorithmic rivalry.</P></Ruled>
          </div>
        </div>
      </Slide>

      <PartSlide
        id="part-5-competitor-intelligence-and-war-gaming"
        n={5}
        title="Competitor Intelligence and War-Gaming"
        lines={[
          "Anticipating competitor behavior requires systematic ethical intelligence gathering rather than ad-hoc guesswork during annual retreats.",
          "Structured war-gaming stress-tests marketing plans before capital is committed.",
        ]}
      />

      <Slide id="building-an-ethical-competitive-intelligence-system" border className="!py-8">
        <SlideHeading>Building an Ethical Competitive Intelligence System</SlideHeading>
        <div className={`grid w-full gap-5 ${LARGE}`}>
          <Ruled><P className="!max-w-none"><Term>Ethical competitive intelligence</Term> synthesizes public filings, patent applications, job postings, pricing logs, distributor feedback, and win-loss interviews.</P></Ruled>
          <div className={TWO}>
            <Ruled><P>Engineering job descriptions and supplier tooling orders often reveal a competitor&apos;s strategic pivot twelve months before commercial launch.</P></Ruled>
            <Ruled><P>Win-loss interviews with recently lost B2B prospects and churned B2C buyers expose how competitors pitch against the firm in practice.</P></Ruled>
          </div>
          <Ruled><P className="!max-w-none">Strict legal and ethical governance prohibits industrial espionage, misrepresentation, and any direct or indirect price or territory coordination.</P></Ruled>
        </div>
      </Slide>

      <Slide id="diagnosing-competitor-blind-spots-and-assumptions" border className="!py-8">
        <SlideHeading>Diagnosing Competitor Blind Spots and Assumptions</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Competitors do not respond solely as textbook profit calculators: their reactions reflect executive backgrounds, organizational incentives, and historical blind spots.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Public earnings promises to protect quarterly operating margin percentages often restrain publicly traded incumbents from matching aggressive challenger pricing.</P></Ruled>
          <Ruled><P>Legacy sales-compensation rules and dealer agreements frequently prevent incumbents from embracing direct digital channels quickly.</P></Ruled>
          <Ruled><P>Mapping each rival&apos;s internal constraints reveals asymmetric moves that competitors are structurally reluctant or slow to counter.</P></Ruled>
        </div>
      </Slide>

      <Slide id="conducting-a-marketing-strategy-war-game" border className="!py-8" exercise={exercise["conducting-a-marketing-strategy-war-game"]}>
        <SlideHeading>Conducting a Marketing Strategy War Game</SlideHeading>
        <NumberedGrid
          items={[
            <>In a <Term>competitive war game</Term>, cross-functional managers divide into separate teams role-playing the firm, each major incumbent, an insurgent startup, and target customer segments (plus AI procurement agents).</>,
            "In Round 1, the home team executes its proposed product, pricing, or channel initiative, and rival teams independently formulate their profit-maximizing counter-moves based on each rival's real cost structure and incentives.",
            "In Round 2, customer teams allocate market share across the resulting offers, revealing second-order vulnerabilities such as distributor defection or margin compression.",
            <>War-gaming routinely uncovers flawed assumptions (&quot;Competitor X won&apos;t match in enterprise accounts&quot;) at negligible cost inside a conference room rather than in the live market.</>,
          ]}
        />
      </Slide>

      <Slide id="discussion-war-gaming-entry-into-automated-accounting-software" border className="!py-8">
        <SlideHeading>Discussion: War-Gaming Entry Into Automated Accounting Software</SlideHeading>
        <Discussion
          scenario={"A European fintech unicorn plans to enter the Canadian small-business accounting software market by offering AI-automated bookkeeping at half the monthly price of the dominant incumbent, which currently holds 70 percent share and deep integrations with local tax accountants."}
          question={"Role-play the incumbent's executive team: why would matching the entrant's 50 percent price cut across your installed base be a mistake, and what combination of switching-cost reinforcement, accountant-channel incentives, and tiered AI packaging should you deploy instead?"}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-3"
          large={false}
          items={[
            "Competitive boundaries are defined by customer substitution across product-form, category, and generic alternatives rather than by manufacturing classifications.",
            "Long-term profitability requires both competing in structurally attractive profit pools (five forces) and building VRIO resources protected by isolating mechanisms.",
            "Game-theoretic analysis forces strategists to look forward to rivals' incentives and reason backward before cutting prices, expanding capacity, or entering new segments.",
            "Incumbents counter asymmetric low-end disruptors through targeted preemption, disciplined fighter brands, or autonomous business units rather than across-the-board flagship price cuts.",
            "Automated repricing and simultaneous benchmarking by AI shopping agents erase information-friction shelters, elevating proprietary product, ecosystem, and switching-cost moats.",
            "Ethical competitive intelligence and multi-round war games stress-test strategic plans against realistic competitor retaliation before resources are locked in.",
          ]}
        />
      </Slide>
    </SlideDeck>
  );
}
