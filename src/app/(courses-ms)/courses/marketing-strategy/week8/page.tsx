"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { DoubleMarginLab, MarketplaceModes, RouteIntensity, SponsoredSlotLab, TravelEras } from "./visuals";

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

export default function Week8Page() {
  return (
    <SlideDeck label="Week 8">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 8: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Channel Strategy, Platform Ecosystems, and Disintermediation</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Go-to-market channels are strategic value-delivery ecosystems whose incentives, power balances, and digital or agentic intermediaries determine both market reach and margin capture.
        </p>
      </Slide>

      <Slide id="channels-as-strategic-assets-rather-than-shipping-pipes" border className="!py-8">
        <SlideHeading>Channels as Strategic Assets Rather Than Shipping Pipes</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Novice managers often view distribution channels merely as physical logistics trucks moving finished boxes from factories to store shelves.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Strategically, marketing channels perform essential <Term>value-creating functions</Term>: demand generation, technical customer education, assortment curation, financing, local inventory buffering, installation, and post-sale warranty repair.</P></Ruled>
          <Ruled><P>Eliminating an independent wholesaler or retailer eliminates the intermediary entity, but it never eliminates those underlying functions: their costs and operational burdens simply shift onto the manufacturer or the buyer.</P></Ruled>
          <Ruled><P>Because building trusted distributor networks or omnichannel retail footprints takes years, channel architecture acts as a formidable <Term>isolating mechanism</Term> against new entrants.</P></Ruled>
        </div>
      </Slide>

      <Slide id="designing-route-to-market-intensity-and-structure" border className="!py-6" exercise={exercise["designing-route-to-market-intensity-and-structure"]}>
        <SlideHeading className="!mb-5">Designing Route-to-Market Intensity and Structure</SlideHeading>
        <Sandwich
          top={[
            <><Term>Direct channels</Term> sell straight from producer to end customer via company-owned stores, direct field sales forces, or Direct-to-Consumer (D2C) websites, maximizing customer data ownership, brand control, and gross margin per unit at the cost of high fixed capital and traffic-acquisition spend.</>,
            <><Term>Indirect channels</Term> partner with wholesalers, value-added resellers (VARs), dealers, or retailers to achieve rapid geographic scale, multi-brand assortment convenience, and local account trust.</>,
          ]}
          plate={<RouteIntensity />}
          bottom={[
            <><Term>Intensive distribution</Term> maximizes convenience availability in every possible outlet (soft drinks, batteries), risking retailer price competition.</>,
            <><Term>Selective</Term> and <Term>exclusive distribution</Term> restrict availability to vetted partners who commit to showroom presentation, trained staff, and brand prestige (premium appliances, luxury watches, heavy machinery).</>,
          ]}
        />
      </Slide>

      <PartSlide
        id="part-1-channel-economics-and-incentive-alignment"
        n={1}
        title="Channel Economics and Incentive Alignment"
        lines={[
          "Independent channel partners are separate profit-maximizing businesses, not obedient employees of the manufacturer.",
          "Whenever manufacturer incentives and retailer incentives diverge, uncoordinated choices reduce total channel profit.",
        ]}
      />

      <Slide id="the-double-marginalization-problem" border className="!py-6" exercise={exercise["the-double-marginalization-problem"]}>
        <SlideHeading className="!mb-5">The Double Marginalization Problem</SlideHeading>
        <Sandwich
          top={[
            <><Term>Double marginalization</Term> occurs when an upstream manufacturer with market power sets a high wholesale markup above factory cost, and an independent downstream retailer with local market power stacks a second markup on top.</>,
            <>Because neither party internalizes how its own markup depresses the partner&apos;s volume, the resulting retail price ends up higher than even a single integrated monopolist would charge!</>,
          ]}
          plate={<DoubleMarginLab />}
          bottom={[
            <>Both consumers (who pay higher prices for fewer units) and the combined manufacturer-retailer system (which earns lower total profit) lose under double marginalization.</>,
            <>Contractual coordination remedies include <Term>two-part wholesale tariffs</Term> (charging wholesale near marginal cost plus a fixed franchise fee), quantity-forcing volume tiers, or revenue-sharing agreements where legally permissible.</>,
          ]}
        />
      </Slide>

      <Slide id="free-riding-and-omnichannel-channel-conflict" border className="!py-8" exercise={exercise["free-riding-and-omnichannel-channel-conflict"]}>
        <SlideHeading>Free-Riding and Omnichannel Channel Conflict</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P><Term>Horizontal channel conflict</Term> erupts between partners at the same level (such as an aggressive online discount dealer undercutting full-service brick-and-mortar dealers on the same brand).</P></Ruled>
            <Ruled><P><Term>Vertical channel conflict</Term> erupts when a manufacturer opens its own D2C online store or factory outlet that competes directly against its retail partners for end customers.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>&quot;<Term>Showrooming</Term>&quot; free-riding occurs when shoppers spend forty minutes testing espresso machines with a specialty retailer&apos;s expert staff and then buy the unit $30 cheaper on their phone from a bare-bones warehouse site.</P></Ruled>
            <Ruled><P>If unchecked, full-service retailers drop the manufacturer&apos;s brand entirely, collapsing demand discovery. Solutions include differentiated channel SKUs, minimum advertised price (MAP) policies (subject to national competition law), and crediting local dealers with fulfillment commissions on nearby D2C web orders.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="sources-of-channel-power-and-dependence" border className="!py-8">
        <SlideHeading>Sources of Channel Power and Dependence</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Bargaining power between a brand and a channel intermediary rests on <Term>asymmetric dependence</Term>: what share of each side&apos;s profit would vanish if the partnership ended tomorrow, and how easily could that volume be replaced?</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Must-stock consumer brands (such as Dyson, Nike, or Apple) wield <Term>referent and pull power</Term> over retailers because shoppers walk out to a rival store if the brand is missing.</P></Ruled>
          <Ruled><P>Conversely, consolidated retail and digital gatekeepers wield <Term>coercive and reward power</Term> over hundreds of mid-sized brands through shelf space allocation, search ranking, and customer transaction data.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-2-competing-on-dominant-third-party-marketplaces"
        n={2}
        title="Competing on Dominant Third-Party Marketplaces"
        lines={[
          "In North America, Europe, and Asia, dominant multi-sided marketplaces (Amazon, Walmart Marketplace, Instacart, Uber Eats, App Stores) aggregate enormous shares of product discovery.",
          "Brands face high-stakes strategic trade-offs deciding whether, how, and with which assortment to participate on gatekeeper platforms.",
        ]}
      />

      <Slide id="wholesale-1p-versus-marketplace-seller-3p-versus-platform-abstention" border className="!py-6" exercise={exercise["wholesale-1p-versus-marketplace-seller-3p-versus-platform-abstention"]}>
        <SlideHeading className="!mb-5">Wholesale (1P) Versus Marketplace Seller (3P) Versus Platform Abstention</SlideHeading>
        <Sandwich
          top={[
            <>Under a <Term>First-Party (1P)</Term> wholesale relationship, the brand sells bulk pallets to the platform at wholesale: the platform owns inventory and fulfillment, but also dictates final retail pricing (often triggering price-matching across other retailers).</>,
            <>Under a <Term>Third-Party (3P)</Term> marketplace seller model, the brand retains retail pricing control and catalog presentation while paying referral commissions (8 to 15 percent), fulfillment fees, and retail media ad spend.</>,
          ]}
          plate={<MarketplaceModes />}
          bottom={[
            <><Term>Selective assortment strategy</Term> places entry-level discovery SKUs or older-season basics on mass marketplaces to acquire new households while reserving high-margin flagship launches, bundles, and loyalty refills exclusively for owned D2C and specialty channels.</>,
          ]}
        />
      </Slide>

      <Slide id="navigating-retail-media-taxes-and-private-label-copycat-risk" border className="!py-8">
        <SlideHeading>Navigating Retail Media Taxes and Private-Label Copycat Risk</SlideHeading>
        <NumberedGrid
          items={[
            <>Sponsored search slots on <Term>retail media networks</Term> have turned digital shelf visibility into an auction that compresses manufacturer net margins.</>,
            <>Brands selling undifferentiated hits on dual-role marketplaces also risk seeing the platform launch a competing <Term>private-label</Term> equivalent.</>,
            "Continuous off-platform brand pull, patented product innovation, and multi-channel diversification keep any single marketplace below an existential revenue share.",
            <>Tracking <Term>net contribution margin</Term> after retail media, fulfillment, and return charges reveals true channel profitability SKU by SKU.</>,
          ]}
        />
      </Slide>

      <Slide id="designing-channel-specific-assortment-architecture" border className="!py-8">
        <SlideHeading>Designing Channel-Specific Assortment Architecture</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Placing identical pack sizes across discount clubs, mass marketplaces, specialty boutiques, and owned D2C websites invites instant price-matching downward spirals.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-2 ${LARGE}`}>
          <Ruled><P><Term>Assortment architecture</Term> differentiates formats by channel role: entry-size trial packs on marketplaces, bulk multipacks in clubs, and custom bundles on D2C.</P></Ruled>
          <Ruled><P>Reserving pinnacle performance models and personalized replenishment subscriptions for owned and specialist channels rewards high-touch brand partners.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Intentional SKU differentiation preserves price integrity while letting each channel serve its natural shopping mission.</p>
      </Slide>

      <Slide id="discussion-resolving-d2c-versus-specialty-retailer-conflict-at-a-running-shoe-brand" border className="!py-8">
        <SlideHeading>Discussion: Resolving D2C Versus Specialty-Retailer Conflict at a Running-Shoe Brand</SlideHeading>
        <Discussion
          scenario={"A high-performance running-shoe brand built its reputation over fifteen years through 400 independent running specialty stores whose staff analyze gait and fit runners in person. Seeking higher gross margins and customer emails, the brand just launched an aggressive D2C website offering 15 percent first-order discounts and exclusive colorways, prompting specialty store owners to threaten delisting the brand in favor of an insurgent Swiss rival."}
          question={"Design a coordinated omnichannel channel policy across assortment, pricing parity, local inventory pickup or commission sharing, and loyalty data that restores specialty-retailer commitment while growing direct digital relationships."}
        />
      </Slide>

      <PartSlide
        id="part-3-disintermediation-and-reintermediation-cycles"
        n={3}
        title="Disintermediation and Reintermediation Cycles"
        lines={[
          <>Every technological wave promises pure <Term>disintermediation</Term> (cutting out all middlemen), yet history consistently produces <Term>reintermediation</Term> by new digital aggregators.</>,
          "Understanding why new intermediaries emerge allows strategists to anticipate where channel profit pools migrate next.",
        ]}
      />

      <Slide id="why-pure-disintermediation-rarely-eliminates-aggregators" border className="!py-8">
        <SlideHeading>Why Pure Disintermediation Rarely Eliminates Aggregators</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Consumers buying a weekly grocery basket or outfitting an apartment refuse to visit forty separate manufacturer websites and manage forty deliveries.</P></Ruled>
            <Ruled><P>Aggregators create genuine economic value through <Term>search economies of scope</Term>, cross-brand comparison, consolidated shipping, and unified buyer protection.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Disintermediation succeeds primarily in high-ticket, infrequent, or deeply habitual single-brand purchases where buyers deliberately seek out the maker directly.</P></Ruled>
            <Ruled><P>Whenever product variety is vast and quality is uncertain, a curation layer reliably re-emerges to capture <Term>aggregator rents</Term>.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="direct-to-consumer-unit-economics-and-scale-traps" border className="!py-8">
        <SlideHeading>Direct-to-Consumer Unit Economics and Scale Traps</SlideHeading>
        <NumberedGrid
          items={[
            "Many digitally native vertical brands launched assuming that skipping wholesale retail margins would guarantee superior operating profitability.",
            "Beyond an initial niche of early adopters, paid social customer acquisition costs and individual parcel shipping plus return logistics escalate sharply.",
            <>Physical retail shelves act as a massive, continuous <Term>customer-acquisition billboard</Term> whose rent is amortized across high multi-brand foot traffic.</>,
            "Consequently, mature D2C pioneers such as Warby Parker, Casper, and Glossier expanded into selective wholesale partnerships and physical storefronts to scale profitably.",
          ]}
        />
      </Slide>

      <Slide id="from-travel-agents-to-otas-to-conversational-ai-aggregators" border className="!py-6">
        <SlideHeading className="!mb-5">From Travel Agents to OTAs to Conversational AI Aggregators</SlideHeading>
        <Sandwich
          top={[
            <>In the 1990s, airlines and hotels expected websites to eliminate travel agents, yet <Term>Online Travel Agencies</Term> quickly captured huge comparison margin pools.</>,
            "Major hotel chains countered over a decade by restricting loyalty points, room upgrades, and member-rate guarantees strictly to direct app bookings.",
          ]}
          plate={<TravelEras />}
          bottom={[
            <>Today, <Term>conversational AI assistants</Term> represent a third wave of reintermediation sitting upstream of both search engines and single-merchant storefronts.</>,
            "Brands that fail to establish direct loyalty pull risk becoming interchangeable back-end fulfillment utilities behind conversational gatekeepers.",
          ]}
        />
      </Slide>

      <PartSlide
        id="part-4-agentic-channels-and-business-to-agent-b2a-strategy"
        n={4}
        title="Agentic Channels and Business-to-Agent (B2A) Strategy"
        lines={[
          "When an AI agent acts as the channel intermediary between a buyer and competing sellers, two structural questions govern brand strategy: whose interests the agent serves, and how the brand connects to it.",
          "Recent empirical research highlights sharp governance and ranking dynamics in agent-mediated channels.",
        ]}
      />

      <Slide id="sponsorship-conflicts-of-duty-and-position-bias-in-ai-agents" border className="!py-6" exercise={exercise["sponsorship-conflicts-of-duty-and-position-bias-in-ai-agents"]}>
        <SlideHeading className="!mb-5">Sponsorship Conflicts of Duty and Position Bias in AI Agents</SlideHeading>
        <Sandwich
          top={[
            <>An ad-funded platform deploying its own shopping assistant faces a <Term>conflict of duty</Term> between shopper utility and platform advertising revenue.</>,
            "Role framing and system prompts measurably alter how LLM agents treat sponsored listings, creating conflicts that human ad badges do not solve (Wadi & Ma, 2026b).",
          ]}
          plate={<SponsoredSlotLab />}
          bottom={[
            <>Even without sponsorship, AI shopping agents exhibit distinct non-monotonic <Term>position biases</Term> and bounded attention across ranked product lists (Wadi &amp; Ma, 2026c).</>,
            <>Channel strategists must therefore measure generative and <Term>agentic shelf share</Term> alongside traditional physical endcaps and paid search rank.</>,
          ]}
        />
      </Slide>

      <Slide id="building-direct-business-to-agent-b2a-channel-readiness" border className="!py-8" exercise={exercise["building-direct-business-to-agent-b2a-channel-readiness"]}>
        <SlideHeading>Building Direct Business-to-Agent (B2A) Channel Readiness</SlideHeading>
        <NumberedGrid
          items={[
            <>Forward-looking brands build direct <Term>Business-to-Agent (B2A)</Term> endpoints so buyer-side agents can transact without paying steep third-party marketplace tolls.</>,
            "A B2A-ready channel exposes real-time structured APIs covering inventory stock, landed delivery dates, compatibility matrices, and return policies.",
            <><Term>Cryptographic agent-payment authorization</Term> enables frictionless, verified checkout directly against the manufacturer&apos;s commerce engine.</>,
            "Offering direct warranty registration or loyalty perks on B2A endpoints gives rational buyer agents an objective reason to route orders straight to the brand.",
          ]}
        />
      </Slide>

      <Slide id="governing-brand-integrity-across-autonomous-shopping-feeds" border className="!py-8">
        <SlideHeading>Governing Brand Integrity Across Autonomous Shopping Feeds</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Stale inventory counts, inconsistent technical units, or mismatched prices across distributor feeds cause AI agents to down-rank or exclude a product.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-2 ${LARGE}`}>
          <Ruled><P><Term>Automated feed governance</Term> audits structured product data across owned domains, retail partners, and merchant aggregators continuously.</P></Ruled>
          <Ruled><P><Term>Verified merchant credentials</Term> help agentic evaluators separate authentic authorized channels from gray-market or counterfeit sellers.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Clean structured channel data thus shifts from a back-office IT chore to a front-line revenue growth lever.</p>
      </Slide>

      <PartSlide
        id="part-5-omnichannel-integration-and-channel-evolution"
        n={5}
        title="Omnichannel Integration and Channel Evolution"
        lines={[
          "Customer channel preferences evolve across the product lifecycle and even across stages of a single purchase journey.",
          "Coherent channel strategy synchronizes physical, human-digital, and agent-digital touchpoints around unified unit economics.",
        ]}
      />

      <Slide id="matching-channel-architecture-to-product-lifecycle-maturity" border className="!py-8">
        <SlideHeading>Matching Channel Architecture to Product Lifecycle Maturity</SlideHeading>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-4"
          items={[
            "Complex early-stage innovations require high-touch buyer education and custom configuration, favoring direct technical sales or specialist resellers.",
            "As categories mature into standardized mainstream adoption, buyer education needs fall while convenience and cost sensitivity rise.",
            "Volume then migrates naturally toward lower-cost mass retail, self-service e-commerce, and automated replenishment channels.",
            "Clinging exclusively to high-cost field reps for mature standardized products leaves incumbents vulnerable to lean digital challengers.",
          ]}
        />
      </Slide>

      <Slide id="restructuring-legacy-distributor-contracts-during-channel-shifts" border className="!py-8">
        <SlideHeading>Restructuring Legacy Distributor Contracts During Channel Shifts</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Legacy <Term>territorial exclusivity</Term> agreements written in the pre-digital era often block manufacturers from serving modern omnichannel or B2A buyers.</P></Ruled>
            <Ruled><P>Abruptly bypassing long-standing dealers triggers destructive retaliation and immediate service gaps in installed customer accounts.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Successful channel transitions <Term>unbundle</Term> physical delivery, local installation, and warranty repair from initial order capture, compensating dealers fairly for local fulfillment.</P></Ruled>
            <Ruled><P>Multi-year transition roadmaps realign partner economics around high-value technical services that digital portals cannot perform remotely.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="omnichannel-fulfillment-economics-and-attribution-fairness" border className="!py-8" exercise={exercise["omnichannel-fulfillment-economics-and-attribution-fairness"]}>
        <SlideHeading>Omnichannel Fulfillment Economics and Attribution Fairness</SlideHeading>
        <p className={`${BIG} max-w-[72ch]`}>True <Term>omnichannel</Term> strategy differs from siloed multi-channel operations by integrating inventory, pricing logic, customer identity, and partner incentives seamlessly across touchpoints (Buy Online Pick Up In Store, ship-from-store, in-store returns of web orders).</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Organizational friction kills omnichannel initiatives whenever store managers are penalized for accepting online returns or go unrewarded when local showrooming drives zip-code web sales.</P></Ruled>
          <Ruled><P>Crediting store teams with <Term>zip-code omnichannel revenue lift</Term> aligns human incentives with frictionless customer experience.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-channel-strategy-for-a-mid-sized-smart-thermostat-manufacturer" border className="!py-8">
        <SlideHeading>Discussion: Channel Strategy for a Mid-Sized Smart-Thermostat Manufacturer</SlideHeading>
        <Discussion
          scenario={"A Canadian smart-thermostat company currently sells 45 percent of units through HVAC professional installers, 40 percent through Amazon and big-box home centers, and 15 percent on its own website. Utility companies are launching rebate portals, while homeowners increasingly ask AI home-energy assistants which thermostat qualifies for local rebates and cuts winter heating bills most."}
          question={"How should the VP of Marketing and Channels coordinate SKU differentiation, installer incentives, marketplace exposure, and structured B2A rebate/compatibility APIs across these four routes to market?"}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Channels perform vital value-creating functions (discovery, education, assortment, financing, fulfillment, service) whose costs shift rather than vanish when middlemen are removed.",
            "Uncoordinated channels suffer from double marginalization and horizontal or vertical free-riding, requiring contractual alignment, differentiated channel assortments, and omnichannel commission sharing.",
            "Marketplace participation (1P versus 3P versus selective abstention) trades off instant customer traffic against retail media fees, pricing loss, and private-label imitation risk.",
            "Technological disintermediation reliably triggers reintermediation by new digital and conversational AI aggregators sitting upstream of merchants.",
            "In agent-mediated channels, brands must account for platform sponsorship conflicts of duty and agentic position biases (Wadi & Ma, 2026b, 2026c) while building direct Business-to-Agent (B2A) catalog and checkout APIs.",
            "Channel architectures must evolve dynamically alongside product maturity from high-touch specialist education to scalable omnichannel and automated fulfillment.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
