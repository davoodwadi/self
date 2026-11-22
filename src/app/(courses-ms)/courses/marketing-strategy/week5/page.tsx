"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { ArchitectureSpectrum, BrandEquityChain, DelegationTree, PortfolioRoles, ReviewIncentives } from "./visuals";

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

export default function Week5Page() {
  return (
    <SlideDeck label="Week 5">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 5: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Brand Portfolio Architecture and Reputation Strategy</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Brand equity and verified market reputation act as strategic isolating mechanisms only when governed through disciplined portfolio architecture, credible quality, and sound review ecosystems.
        </p>
      </Slide>

      <Slide id="brands-as-strategic-economic-assets" border className="!py-8">
        <SlideHeading>Brands as Strategic Economic Assets</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>A brand is far more than a visual logo or advertising tagline. Strategically, a <Term>brand</Term> is an intangible market-based asset summarizing a firm&apos;s accumulated reputation and quality commitments.</p>
        <div className={`mt-8 grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Under information asymmetry, buyers cannot inspect the long-term reliability of an aircraft engine, cloud database, or infant formula prior to purchase.</P></Ruled>
          <Ruled><P>A trusted brand acts as a <Term>credible economic bond</Term>: because a multi-billion-dollar brand stands to lose decades of future margin across its entire product line if it cheats on quality today, buyers rationally trust its promises.</P></Ruled>
          <Ruled><P>Strong brand equity translates into four measurable strategic advantages: higher price premiums, lower price elasticity during rival promotions, lower customer acquisition cost, and faster distribution acceptance.</P></Ruled>
        </div>
      </Slide>

      <Slide id="customer-based-and-financial-brand-equity" border className="!py-6" exercise={exercise["customer-based-and-financial-brand-equity"]}>
        <SlideHeading className="!mb-5">Customer-Based and Financial Brand Equity</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>Customer-based brand equity</Term> (Keller) is the differential effect that brand knowledge has on customer response to the marketing of that brand compared with an identical unbranded product.</P></Ruled>
          <Ruled><P>Two customers viewing the exact same technical laptop specification respond differently when one carries a trusted enterprise brand badge and the other carries an unknown name.</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[56rem]"><BrandEquityChain /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P><Term>Financial brand equity</Term> measures the net present value of the incremental future cash flows earned by the branded product over a functionally equivalent unbranded baseline.</P></Ruled>
          <Ruled><P>Brand investments build durable value only when awareness is paired with strong, favorable, and unique associations relevant to target segment needs.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-1-brand-architecture-strategy"
        n={1}
        title="Brand Architecture Strategy"
        lines={[
          "As organizations grow through new product launches and corporate acquisitions, they accumulate multiple brand names, sub-brands, and product tiers.",
          <><Term>Brand architecture</Term> defines how all brands within the firm&apos;s portfolio relate to one another and to the corporate parent.</>,
        ]}
      />

      <Slide id="branded-house-versus-house-of-brands" border className="!py-6" exercise={exercise["branded-house-versus-house-of-brands"]}>
        <SlideHeading className="!mb-5">Branded House Versus House of Brands</SlideHeading>
        <Plate className="mx-auto mb-5 max-w-[56rem]"><ArchitectureSpectrum /></Plate>
        <div className={TWO}>
          <div className={STACK}>
            <Ruled><P>In a <Term>Branded House</Term> architecture, a single master parent brand spans almost every offering (such as FedEx, Virgin, or Google), maximizing marketing scale efficiency and instant trust transfer to new launches.</P></Ruled>
            <Ruled><P>The strategic risk of a Branded House is contagion and positioning constraint: a safety scandal or low-budget launch in one division immediately tarnishes the master brand everywhere.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>In a <Term>House of Brands</Term> architecture, each product line operates under an independent standalone brand name largely hidden from the corporate parent (such as Procter &amp; Gamble or Unilever).</P></Ruled>
            <Ruled><P>A House of Brands allows incompatible positionings (selling both luxury skincare and industrial bleach) and insulates sister brands from crises, at the cost of maintaining separate advertising budgets for every brand.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="sub-brands-endorsed-brands-and-extension-fit" border className="!py-8" exercise={exercise["sub-brands-endorsed-brands-and-extension-fit"]}>
        <SlideHeading>Sub-Brands, Endorsed Brands, and Extension Fit</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Hybrid architectures balance master-brand scale efficiency against segment-specific positioning flexibility.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P><Term>Endorsed brands</Term> pair an independent product brand with a corporate assurance stamp, such as Courtyard by Marriott, lending instant credibility.</P></Ruled>
          <Ruled><P><Term>Sub-brands</Term> combine the parent brand with a modifier, such as Apple Watch Ultra, stretching the master brand into new usage tiers.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Choosing between endorsement and sub-branding depends on how closely the new offering aligns with the parent brand&apos;s core quality standards.</p>
      </Slide>

      <Slide id="evaluating-brand-extension-upside-and-dilution-risk" border className="!py-8">
        <SlideHeading>Evaluating Brand Extension Upside and Dilution Risk</SlideHeading>
        <ol className={`grid w-full gap-x-10 gap-y-6 md:grid-cols-2 ${LARGE}`}>
          {[
            <><Term>Brand extensions</Term> leverage existing awareness and trust to enter adjacent categories at lower launch cost and higher retailer acceptance.</>,
            <>Extension success depends on <Term>perceived fit</Term>: buyers must believe the parent firm&apos;s capabilities or brand meaning transfer credibly to the new product.</>,
            <>Vertical down-market extensions carry severe <Term>dilution risk</Term> when lower-priced tiers erode the exclusivity and margin power of a prestige parent brand.</>,
            <>Up-market extensions from value brands often encounter buyer skepticism unless launched with a distinct sub-brand or independent endorsement.</>,
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <PartSlide
        id="part-2-managing-multi-tier-portfolios-and-private-labels"
        n={2}
        title="Managing Multi-Tier Portfolios and Private Labels"
        lines={[
          "Every brand inside a corporate portfolio should perform a distinct strategic role rather than competing blindly with sister brands for the same customer dollar.",
          "Disciplined portfolio governance assigns clear financial and competitive mandates to each tier.",
        ]}
      />

      <Slide id="strategic-roles-inside-a-multi-brand-portfolio" border className="!py-6" exercise={exercise["strategic-roles-inside-a-multi-brand-portfolio"]}>
        <SlideHeading className="!mb-5">Strategic Roles Inside a Multi-Brand Portfolio</SlideHeading>
        <div className={FIGURE_SPLIT}>
          <Plate><PortfolioRoles /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P><Term>Crown-jewel flagship brands</Term> anchor the firm&apos;s technological halo and premium margins.</P></Ruled>
            <Ruled><P><Term>Cash-cow volume brands</Term> generate steady operating cash flows that fund corporate R&amp;D and emerging growth bets.</P></Ruled>
            <Ruled><P><Term>Entry-point gateway brands</Term> acquire younger or smaller budget-constrained buyers early in their lifecycle and graduate them upward into premium sister brands over time.</P></Ruled>
            <Ruled><P><Term>Flanker (fighter) brands</Term> shield high-margin flagships from discount competitors without forcing the flagship to discount.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="competing-against-retailer-private-labels" border className="!py-8">
        <SlideHeading>Competing Against Retailer Private Labels</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Over the past two decades, <Term>retailer private labels</Term> (such as Costco&apos;s Kirkland Signature, Loblaw&apos;s President&apos;s Choice, and Amazon Basics) have evolved from cheap generic imitations into multi-tier strategic brands.</P></Ruled>
            <Ruled><P>Because the retailer controls shelf placement, point-of-sale data, and zero slotting fees, private labels enjoy a structural 15 to 25 percent cost advantage over national manufacturer brands.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>National manufacturers lose when they allow innovation to stagnate and spend predominantly on trade discounts rather than distinctive R&amp;D and consumer pull.</P></Ruled>
            <Ruled><P>Effective manufacturer responses combine continuous patentable product upgrades, distinctive brand storytelling, and selective manufacturing partnerships only when excess plant capacity would otherwise sit idle.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="brand-pruning-and-post-merger-consolidation" border className="!py-8">
        <SlideHeading>Brand Pruning and Post-Merger Consolidation</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Decades of acquisitions often leave corporations managing 200 brands when 25 brands generate 90 percent of profits.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Long tails of marginal brands fragment executive attention, inflate SKU manufacturing complexity, and weaken bargaining leverage with retailers.</P></Ruled>
          <Ruled><P><Term>Brand pruning</Term> systematically phases out or merges weak overlapping brands, carefully migrating loyal customers to surviving core brands through dual-branded transition packaging and targeted switching offers.</P></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-restructuring-an-acquired-outdoor-apparel-portfolio" border className="!py-8">
        <SlideHeading>Discussion: Restructuring an Acquired Outdoor Apparel Portfolio</SlideHeading>
        <Discussion
          scenario={"An outdoor equipment conglomerate owns an iconic $700 alpine mountaineering jacket brand and just acquired a fast-growing $140 campus fleece brand alongside two struggling mid-tier hiking shoe labels. Management proposes rebranding all four lines under the iconic alpine name to boost short-term sales."}
          question={"Evaluate the upside and long-term brand-dilution risk of this proposal, and recommend an explicit brand architecture across the four lines."}
        />
      </Slide>

      <PartSlide
        id="part-3-reputation-as-a-measurable-market-based-asset"
        n={3}
        title="Reputation as a Measurable Market-Based Asset"
        lines={[
          <>Whereas traditional brand advertising expresses what the firm says about itself, <Term>market reputation</Term> reflects what verified customers, peers, and independent institutions report about the firm.</>,
          "In digital B2C and B2B markets alike, online review ecosystems form a primary pillar of competitive reputation strategy.",
        ]}
      />

      <Slide id="economics-of-electronic-word-of-mouth-and-review-assets" border className="!py-8">
        <SlideHeading>Economics of Electronic Word of Mouth and Review Assets</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Empirical marketing research demonstrates that review <Term>volume</Term>, average <Term>valence</Term> (star rating), <Term>variance</Term>, and <Term>recency</Term> directly govern conversion rates and price realization.</P></Ruled>
          <Ruled><P>Moving from a small handful of reviews to a deep, recent corpus of verified buyer evaluations substantially lowers perceived risk for unfamiliar challenger brands.</P></Ruled>
          <Ruled><P>Surprisingly, moderate rating variance accompanied by detailed usage context often builds higher buyer trust than an implausibly uniform 5.0-star score, which triggers suspicion of manipulation.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Reputation management is therefore a strategic asset-building investment rather than a reactive public-relations chore.</p>
      </Slide>

      <Slide id="designing-review-solicitation-and-incentive-strategies" border className="!py-6" exercise={exercise["designing-review-solicitation-and-incentive-strategies"]}>
        <SlideHeading className="!mb-5">Designing Review Solicitation and Incentive Strategies</SlideHeading>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Because satisfied buyers frequently forget to leave feedback unless prompted, firms actively design post-purchase <Term>review solicitation</Term> programs.</P></Ruled>
          <Ruled><P>Combining intrinsic altruistic appeals with extrinsic financial rewards requires careful framing so monetary cues do not crowd out genuine customer goodwill (Wadi, Senecal, Fredette, &amp; Legoux, 2026).</P></Ruled>
        </div>
        <Plate className="mx-auto my-5 max-w-[56rem]"><ReviewIncentives /></Plate>
        <div className="grid w-full gap-x-10 gap-y-4 md:grid-cols-2">
          <Ruled><P>Tying incentives to review performance or sentiment alters reviewer effort in unintended ways and threatens platform credibility and legal compliance (Wadi, Fredette, Senecal, &amp; Legoux, 2026).</P></Ruled>
          <Ruled><P>Sustainable reputation strategy relies on frictionless verified-buyer prompts, transparent disclosure, and ethical non-contingent feedback collection.</P></Ruled>
        </div>
      </Slide>

      <Slide id="operational-feedback-loops-from-customer-reviews" border className="!py-8">
        <SlideHeading>Operational Feedback Loops From Customer Reviews</SlideHeading>
        <ol className={`grid w-full gap-x-10 gap-y-6 md:grid-cols-2 ${LARGE}`}>
          {[
            "Treating customer reviews strictly as a marketing rating score wastes rich diagnostic intelligence about product design and expectation mismatches.",
            "Text mining across negative two-star and three-star reviews pinpoints recurring sizing errors, unclear instructions, or fragile components months before warranty returns spike.",
            "Public, constructive management responses to critical reviews demonstrate accountability to prospective shoppers reading the thread later.",
            "Closing the loop between review analytics, product engineering, and catalog descriptions raises both product quality and subsequent star ratings organically.",
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <PartSlide
        id="part-4-brand-moats-in-agent-mediated-markets"
        n={4}
        title="Brand Moats in Agent-Mediated Markets"
        lines={[
          "A central strategic debate in contemporary marketing asks whether brands become obsolete when emotionless AI shopping agents evaluate product catalogs on consumers' behalf.",
          <>Careful analysis reveals that AI delegation destroys weak &quot;inertia brands&quot; while amplifying two specific forms of strategic brand power.</>,
        ]}
      />

      <Slide id="brand-pull-in-delegation-prompts-versus-brand-blind-agent-screening" border className="!py-6" exercise={exercise["brand-pull-in-delegation-prompts-versus-brand-blind-agent-screening"]}>
        <SlideHeading className="!mb-5">Brand Pull in Delegation Prompts Versus Brand-Blind Agent Screening</SlideHeading>
        <Plate className="mx-auto mb-5 max-w-[54rem]"><DelegationTree /></Plate>
        <div className={TWO}>
          <div className={STACK}>
            <Ruled><P>Under <Term>direct principal pull</Term>, a buyer who deeply trusts a brand writes that brand name directly into the delegation instruction to the AI agent.</P></Ruled>
            <Ruled><P>When the buyer&apos;s prompt specifies the brand, rivals cannot capture the sale via minor discounts because the agent obeys its principal&apos;s constraint.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Under <Term>open category delegation</Term>, the buyer specifies functional utility goals and price ceilings, leaving the AI agent to screen dozens of brands simultaneously (Wadi &amp; Ma, 2026).</P></Ruled>
            <Ruled><P>During open screening, superficial awareness without underlying quality fails, whereas brands backed by strong specifications and verified review depth win shortlist inclusion.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="auditing-brand-representation-in-conversational-assistants" border className="!py-8">
        <SlideHeading>Auditing Brand Representation in Conversational Assistants</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Foundation models form brand associations from training corpora, web citations, technical documentation, and aggregated review platforms.</P></Ruled>
            <Ruled><P>Outdated web documentation or unaddressed negative forum threads can cause AI assistants to misstate a brand&apos;s current reliability, pricing tier, or category fit.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Systematic <Term>behavioral auditing</Term> queries leading LLMs across diverse buyer personas and category prompts to measure shortlist inclusion and attribute accuracy (Wadi &amp; Fredette, 2025).</P></Ruled>
            <Ruled><P>Publishing authoritative structured product schemas and earning credible independent reviews corrects representation gaps over time.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="protecting-brand-integrity-against-synthetic-clutter-and-impersonation" border className="!py-8">
        <SlideHeading>Protecting Brand Integrity Against Synthetic Clutter and Impersonation</SlideHeading>
        <div className={`grid w-full gap-x-10 gap-y-5 md:grid-cols-3 ${LARGE}`}>
          <Ruled><P>Generative AI lowers the cost for bad actors to flood marketplaces with counterfeit listings, fabricated reviews, and look-alike brand names.</P></Ruled>
          <Ruled><P>Unchecked counterfeit experiences erode buyer trust in the authentic brand when dissatisfied customers blame the trademark owner for defective copies.</P></Ruled>
          <Ruled><P>Strategic <Term>brand protection</Term> combines cryptographic merchant verification, marketplace brand registries, and serialized product authentication.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Direct authoritative catalog feeds on the firm&apos;s own domain give both human shoppers and AI agents a verified source of truth.</p>
      </Slide>

      <PartSlide
        id="part-5-brand-crisis-governance-and-valuation"
        n={5}
        title="Brand Crisis Governance and Valuation"
        lines={[
          "Even the strongest brand portfolio faces periodic operational failures, product recalls, or ethical controversies.",
          "How leadership responds in the first seventy-two hours determines whether brand equity cushions the shock or collapses permanently.",
        ]}
      />

      <Slide id="strategic-crisis-response-product-harm-versus-values-crises" border className="!py-8" exercise={exercise["strategic-crisis-response-product-harm-versus-values-crises"]}>
        <SlideHeading>Strategic Crisis Response: Product-Harm Versus Values Crises</SlideHeading>
        <div className={`grid w-full gap-6 ${LARGE}`}>
          <Ruled><P className="!max-w-none">A <Term>product-harm crisis</Term> involves tangible defects or safety hazards, whereas a <Term>values crisis</Term> involves ethical, labor, or governance misconduct.</P></Ruled>
          <Ruled><P className="!max-w-none">Empirical research on recalls shows that swift, voluntary corrective action outperforms denial or delay in preserving customer trust and shareholder value.</P></Ruled>
          <div className={TWO}>
            <Ruled><P>High prior brand equity cushions accidental technical failures when buyers view the incident as an isolated exception.</P></Ruled>
            <Ruled><P>Conversely, strong moral positioning amplifies public backlash if a values scandal directly contradicts the brand&apos;s central ethical promise.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="co-branding-and-ingredient-brand-alliances" border className="!py-8">
        <SlideHeading>Co-Branding and Ingredient Brand Alliances</SlideHeading>
        <ol className="grid w-full gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            <><Term>Co-branding</Term> pairs two established independent brands on a joint offering, combining complementary capabilities and customer bases to enter new segments.</>,
            <><Term>Ingredient branding</Term>, exemplified by Gore-Tex membranes in outerwear, builds end-buyer demand pull for a specialized component embedded inside partner products.</>,
            <>Co-branding contracts must govern quality control and exclusivity carefully so a partner&apos;s operational failure does not spill over onto the firm&apos;s brand.</>,
            <>Over-licensing an ingredient or luxury brand across too many mediocre partners dilutes scarcity and weakens bargaining leverage.</>,
          ].map((line, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P className="!text-[1.12rem]">{line}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>

      <Slide id="tracking-brand-health-without-falling-into-vanity-metrics" border className="!py-8">
        <SlideHeading>Tracking Brand Health Without Falling Into Vanity Metrics</SlideHeading>
        <p className={`${BIG} max-w-[62ch]`}>Unprompted social media impressions and raw logo awareness are <Term>vanity metrics</Term> if they disconnect from consideration, conversion, and willingness to pay.</p>
        <Ruled className={`mt-10 w-full ${LARGE}`}>
          <P className="!max-w-[70ch]">Strategic <Term>brand scorecards</Term> track aided and unaided category salience across specific buying situations (&quot;category entry points&quot;), relative price premium over private labels, organic brand search share, verified review velocity, and shortlist share in AI assistant audits.</P>
        </Ruled>
      </Slide>

      <Slide id="discussion-defending-a-national-coffee-brand-against-marketplace-copycats-and-ai-reordering" border className="!py-8">
        <SlideHeading>Discussion: Defending a National Coffee Brand Against Marketplace Copycats and AI Reordering</SlideHeading>
        <Discussion
          scenario={"A specialty roast-and-ground coffee brand sells at a 35 percent price premium in supermarkets and online marketplaces. Over the past year, marketplace private-label pods with 10,000 four-and-a-half-star reviews and automated AI household replenishment have eroded 18 percent of its online repeat volume."}
          question={"Design a cohesive brand and reputation strategy specifying: (a) whether to launch a secondary value sub-brand, (b) how to build ethical verified review volume, and (c) how to make customers specify your brand name explicitly inside household AI reorder rules."}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Brand equity functions as an economic bond and isolating mechanism that lowers price sensitivity, reduces customer acquisition cost, and accelerates channel adoption.",
            "Brand architecture choices (from Branded House to House of Brands, sub-brands, and endorsements) trade off marketing scale efficiency against positioning flexibility and contagion risk.",
            "Disciplined portfolio management assigns distinct roles (flagship, cash cow, entry gateway, flanker), counters retailer private labels through continuous innovation, and prunes redundant tail brands.",
            "Online reputation is a strategic market-based asset governed by ethical review solicitation that respects intrinsic motivation and avoids distortionary contingent incentives (Wadi et al., 2026a, 2026b).",
            "In agent-mediated markets, brands win either by earning explicit brand specification inside buyer delegation prompts or by maintaining superior verified specs and third-party review consensus during open agent screening.",
            "Swift, transparent crisis accountability and situation-linked brand tracking safeguard intangible brand value over decades.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
