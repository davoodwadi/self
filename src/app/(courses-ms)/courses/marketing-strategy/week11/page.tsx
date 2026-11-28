"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { AuditLab, CageChart, EntryStaircase, GrayMarketLab, GreenMatrix } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const THREE = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-3";
const STACK = "grid content-start gap-4";
const FIGURE_RIGHT = "grid w-full items-center gap-8 lg:grid-cols-[5fr_6fr] lg:gap-12";
const SIDE = "grid w-full items-start gap-x-12 gap-y-6 lg:grid-cols-[5fr_6fr]";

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
    <div className={`grid w-full gap-x-10 gap-y-4 ${items.length > 2 ? "md:grid-cols-3" : items.length > 1 ? "md:grid-cols-2" : ""}`}>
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

export default function Week11Page() {
  return (
    <SlideDeck label="Week 11">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 11: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Global Marketing Strategy, Sustainability, and Stakeholder Governance</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Expanding across borders and embedding environmental and ethical accountability create durable advantage only when firms calibrate local adaptation, supply-chain credibility, and cross-jurisdictional governance.
        </p>
      </Slide>

      <Slide id="why-geographic-scope-and-societal-legitimacy-are-strategic-choices" border className="!py-8">
        <SlideHeading>Why Geographic Scope and Societal Legitimacy Are Strategic Choices</SlideHeading>
        <p className={`${BIG} max-w-[68ch]`}>Growth-minded firms eventually confront the limits of their domestic core market and look abroad for scale economies, new customer segments, or diversification against regional downturns.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Simultaneously, regulators, institutional investors, retail gatekeepers, and consumers hold corporations accountable for ecological footprints, supply-chain labor standards, and algorithmic fairness.</P></Ruled>
          <Ruled><P>Both international expansion and sustainability initiatives fail badly when treated as superficial PR announcements rather than rigorous <Term>capability and positioning commitments</Term>.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[68ch]`}>This week examines how strategists govern geographic scope, local adaptation trade-offs, sustainable value propositions, and cross-border AI representation.</p>
      </Slide>

      <Slide id="assessing-cross-border-friction-with-the-cage-distance-framework" border className="!py-6" exercise={exercise["assessing-cross-border-friction-with-the-cage-distance-framework"]}>
        <SlideHeading className="!mb-5">Assessing Cross-Border Friction With the CAGE Distance Framework</SlideHeading>
        <Sandwich
          top={[
            "Raw population counts often lure firms into costly international expansions that underestimate the friction of cross-border distance.",
            <><Term>Cultural distance</Term> captures differences in language, social norms, dietary rules, trust structures, and symbolic meanings in Ghemawat&apos;s CAGE framework.</>,
          ]}
          plate={<CageChart />}
          bottom={[
            <><Term>Administrative distance</Term> reflects trade agreements, tariffs, regulatory standards, data-localization mandates, and intellectual property enforcement.</>,
            <><Term>Geographic and economic distances</Term> capture shipping mileage, climate, cold-chain infrastructure, household income distributions, and retail channel fragmentation.</>,
            "Scoring candidate countries across all four CAGE dimensions reveals true entry adaptation costs before capital is committed abroad.",
          ]}
        />
      </Slide>

      <PartSlide
        id="part-1-international-market-entry-and-global-local-balance"
        n={1}
        title="International Market Entry and Global-Local Balance"
        lines={[
          "Once attractive foreign markets are prioritized, strategists determine how much capital and control to commit upon entry and which elements of the marketing mix to standardize versus adapt.",
          "Every step up the commitment ladder trades off downside flexibility against upside margin control.",
        ]}
      />

      <Slide id="sequencing-international-market-entry-modes" border className="!py-6" exercise={exercise["sequencing-international-market-entry-modes"]}>
        <SlideHeading className="!mb-5">Sequencing International Market Entry Modes</SlideHeading>
        <Sandwich
          top={[
            <><Term>Exporting and Cross-Border E-Commerce</Term> ship domestically produced goods via foreign distributors or global marketplaces, minimizing upfront capital risk while exposing the firm to tariffs, shipping costs, and weak local market control.</>,
            <><Term>Licensing and Franchising</Term> grant local operators the right to use the firm&apos;s brand, patents, or operating format in exchange for royalties (widely used by global hotel and quick-service restaurant chains), scaling rapidly with partner capital while risking quality inconsistency or creating a future competitor when licenses expire.</>,
          ]}
          plate={<EntryStaircase />}
          bottom={[
            <><Term>Strategic Alliances and Joint Ventures</Term> pair the entrant&apos;s technology and brand with a local partner&apos;s regulatory access, distribution network, and cultural fluency, though shared governance frequently creates strategic deadlocks over time.</>,
            <><Term>Wholly Owned Subsidiaries</Term> (greenfield build or local acquisition) provide full control over brand quality, proprietary IP, and profits, while demanding maximum capital investment and political-risk exposure.</>,
          ]}
        />
      </Slide>

      <Slide id="global-standardization-versus-local-adaptation-glocalization" border className="!py-8" exercise={exercise["global-standardization-versus-local-adaptation-glocalization"]}>
        <SlideHeading>Global Standardization Versus Local Adaptation (Glocalization)</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <Ruled><P><Term>Full global standardization</Term> uses identical product specs, global positioning, and creative campaigns worldwide to maximize R&amp;D amortization, manufacturing scale economies, and consistent brand identity for globally mobile buyers (common in semiconductors, commercial aircraft, and luxury fashion).</P></Ruled>
          <Ruled><P><Term>Local adaptation</Term> tailors formulation, package size, price corridors, payment methods, and channel formats to local CAGE realities (for example, selling single-use 15-cent shampoo sachets through neighborhood stores in emerging markets where households earn daily wages, or adapting restaurant menus to local dietary laws).</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[68ch]`}>Disciplined &quot;<Term>glocal</Term>&quot; strategy standardizes the core value platform and back-end quality architecture while modularizing local flavors, pack sizes, last-mile channels, and cultural storytelling.</p>
      </Slide>

      <Slide id="country-of-origin-effects-and-reverse-innovation" border className="!py-8">
        <SlideHeading>Country-of-Origin Effects and Reverse Innovation</SlideHeading>
        <div className={SIDE}>
          <p className={BIG}><Term>Country-of-origin (COO)</Term> associations act as extrinsic quality cues when buyers evaluate unfamiliar foreign brands (such as Swiss precision watchmaking, German industrial engineering, Japanese automotive reliability, or Korean skincare innovation).</p>
          <div className={`${STACK} ${LARGE}`}>
            <Ruled><P>Historically, multinationals developed expensive products in rich home markets and stripped features out (&quot;glocalization downward&quot;) for emerging markets, often losing to agile local champions.</P></Ruled>
            <Ruled><P><Term>Reverse innovation</Term> designs ultra-reliable, affordable solutions from scratch inside resource-constrained emerging markets (such as GE&apos;s portable battery-powered ultrasound machine originally built for rural clinics in China and India) and subsequently exports those disruptive innovations back into Western emergency rooms and ambulances!</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="managing-gray-markets-and-parallel-imports" border className="!py-6">
        <SlideHeading className="!mb-5">Managing Gray Markets and Parallel Imports</SlideHeading>
        <Sandwich
          top={[
            <>When a firm sets wide price differentials across neighboring countries to reflect differences in local income or healthcare reimbursement, unauthorized arbitrageurs buy bulk stock in the low-price country and resell it into the high-price country (&quot;<Term>parallel imports</Term>&quot; or &quot;<Term>gray markets</Term>&quot;).</>,
          ]}
          plate={<GrayMarketLab />}
          bottom={[
            "Gray-market diversion undercuts authorized high-service dealers, erodes regional profit pools, and leaves end buyers with incompatible warranties or voltage standards.",
            <>Strategic remedies harmonize net wholesale <Term>price corridors</Term> within shipping-plus-tariff bounds, track serialized batch codes across distributors, and tie local warranty service to authorized regional serial numbers.</>,
          ]}
        />
      </Slide>

      <Slide id="discussion-entering-southeast-asia-with-a-canadian-cold-weather-functional-beverage" border className="!py-8">
        <SlideHeading>Discussion: Entering Southeast Asia With a Canadian Cold-Weather Functional Beverage</SlideHeading>
        <Discussion
          scenario={"A Vancouver-based functional hydration brand ($90M domestic revenue, sold in 12-packs at $28 via Costco, Loblaws, and Amazon.ca) wants to enter Indonesia and Vietnam, where tropical heat creates high hydration demand but 70 percent of beverage volume moves through small ambient-temperature street shops in single-serve packs under $0.80 USD."}
          question={"Apply the CAGE framework and global-local trade-off logic to evaluate whether the firm should enter, which entry mode fits best, and what would have to change across product format, pricing, and channels."}
        />
      </Slide>

      <PartSlide
        id="part-2-sustainability-as-competitive-marketing-strategy"
        n={2}
        title="Sustainability as Competitive Marketing Strategy"
        lines={[
          "Environmental and social sustainability is often misframed either as pure philanthropic charity disconnected from strategy or as a cynical packaging repaint.",
          "Strategically, sustainability creates durable value when it lowers resource waste, opens premium or regulated B2B tenders, builds circular customer lock-in, and mitigates existential regulatory and supply shocks.",
        ]}
      />

      <Slide id="closing-the-attitude-behavior-gap-in-sustainable-positioning" border className="!py-8" exercise={exercise["closing-the-attitude-behavior-gap-in-sustainable-positioning"]}>
        <SlideHeading>Closing the Attitude-Behavior Gap in Sustainable Positioning</SlideHeading>
        <div className={FIGURE_RIGHT}>
          <div className="grid content-start gap-3">
            <Ruled><P>Surveys routinely report that 70 percent of consumers say they prefer sustainable brands, yet pure &quot;pay 30 percent more for lower performance to help the planet&quot; products frequently capture less than 5 percent market share (the green <Term>attitude-behavior gap</Term>).</P></Ruled>
            <Ruled><P>Mainstream sustainable strategies succeed by bundling environmental impact with concrete <Term>private buyer utility</Term>: lower lifetime electricity bills (heat pumps, EVs), superior durability (Patagonia repairable outerwear), cleaner ingredients, or lower B2B waste-disposal fees.</P></Ruled>
            <Ruled><P>In B2B supply chains, Scope 3 carbon accounting and European Union border-adjustment/due-diligence rules increasingly turn verified low-carbon production into a hard qualification gate for winning enterprise contracts.</P></Ruled>
          </div>
          <Plate><GreenMatrix /></Plate>
        </div>
      </Slide>

      <Slide id="circular-business-models-refill-remanufacturing-and-recommerce" border className="!py-8">
        <SlideHeading>Circular Business Models: Refill, Remanufacturing, and Recommerce</SlideHeading>
        <div className="grid w-full max-w-[72rem] gap-8">
          <Ruled><p className={`${BIG} max-w-[64ch]`}>Linear &quot;take-make-dispose&quot; models forfeit all residual material and customer value the moment a product wears out or gets discarded.</p></Ruled>
          <Ruled><p className={`${BIG} max-w-[68ch]`}><Term>Circular strategies</Term> (Caterpillar heavy-equipment remanufacturing, reusable B2B industrial pallets, brand-owned certified recommerce trade-in marketplaces like Lululemon Like New or Patagonia Worn Wear) capture secondary-market margins, keep counterfeit goods out of resale channels, and bring budget-conscious younger cohorts into the brand ecosystem early.</p></Ruled>
        </div>
      </Slide>

      <Slide id="greenwashing-liability-and-substantiation-governance" border className="!py-8" exercise={exercise["greenwashing-liability-and-substantiation-governance"]}>
        <SlideHeading>Greenwashing Liability and Substantiation Governance</SlideHeading>
        <p className={`${BIG} max-w-[72ch]`}><Term>Greenwashing</Term> occurs when a firm makes vague, unsubstantiated, selective, or misleading environmental claims (&quot;Eco-Friendly!&quot;, &quot;Carbon Neutral&quot;, &quot;100% Green&quot;) without credible lifecycle evidence, or trumpets a tiny green product line while expanding high-emission core operations.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Recent amendments to the Canadian Competition Act and EU Green Claims rules require explicit, internationally recognized scientific substantiation for environmental product and corporate claims, backed by severe administrative monetary penalties and private litigation exposure.</P></Ruled>
          <Ruled><P>Credible sustainability marketing relies on third-party <Term>lifecycle assessments (LCAs)</Term>, transparent progress reporting (including missed targets), and specific, verifiable metric statements rather than sweeping green buzzwords.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-3-stakeholder-capitalism-inclusivity-and-brand-activism-risks"
        n={3}
        title="Stakeholder Capitalism, Inclusivity, and Brand Activism Risks"
        lines={[
          "Modern marketing leaders navigate polarized social environments where employees, activist groups, politicians, and diverse consumer segments hold conflicting expectations of corporate voice.",
          "Strategic discipline distinguishes authentic stakeholder alignment from reactive performative gestures.",
        ]}
      />

      <Slide id="strategic-alignment-versus-performative-brand-activism" border className="!py-8">
        <SlideHeading>Strategic Alignment Versus Performative Brand Activism</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Taking public stances on contested socio-political issues carries sharp risk when disconnected from the firm&apos;s mission or contradicted by internal practices.</P></Ruled>
            <Ruled><P>Consumers and employees quickly penalize <Term>performative campaigns</Term> when supply-chain labor conditions, lobbying, or governance contradict advertised ideals.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P><Term>Authentic stakeholder strategy</Term> aligns societal commitments directly with core operational capabilities where the firm can verify measurable impact.</P></Ruled>
            <Ruled><P>Clear board-level governance defines when corporate voice is appropriate and ensures internal operations match external commitments first.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="inclusive-market-design-as-growth-strategy" border className="!py-8">
        <SlideHeading>Inclusive Market Design as Growth Strategy</SlideHeading>
        <NumberedGrid
          items={[
            "Treating diverse demographic, linguistic, accessibility, or rural segments as peripheral afterthoughts leaves substantial addressable demand underserved.",
            <><Term>Universal design</Term> innovations, such as OXO ergonomic grips originally created for arthritic hands, frequently improve usability and preference across the entire mainstream market.</>,
            <>Authentic <Term>co-design</Term> with underrepresented communities, including respectful Indigenous economic partnerships in Canada, builds durable relational trust.</>,
            "Inclusive product, sizing, interface, and service design expands total addressable market while strengthening brand legitimacy.",
          ]}
        />
      </Slide>

      <Slide id="ethical-supply-chain-transparency-and-traceability" border className="!py-8">
        <SlideHeading>Ethical Supply-Chain Transparency and Traceability</SlideHeading>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-4"
          items={[
            "Modern brand equity extends upstream to raw-material sourcing, agricultural practices, and sub-tier factory labor standards.",
            "Customs forced-labor import bans and mandatory corporate due-diligence laws can halt port shipments overnight when upstream provenance is opaque.",
            <><Term>Batch-level supply-chain traceability</Term> transforms ethical compliance from a defensive audit burden into verifiable provenance valued by retail partners and buyers.</>,
            "Publishing audited supplier lists and remediation progress protects institutional trust far better than opaque assurances.",
          ]}
        />
      </Slide>

      <PartSlide
        id="part-4-global-governance-and-cultural-bias-in-ai-mediated-markets"
        n={4}
        title="Global Governance and Cultural Bias in AI-Mediated Markets"
        lines={[
          "Deploying AI-driven marketing personalization and competing through AI shopping assistants across global markets introduces two new strategic risks: regulatory divergence and embedded model biases.",
          "Multinational brands cannot assume a single AI governance setup works identically across jurisdictions.",
        ]}
      />

      <Slide id="navigating-divergent-global-ai-and-privacy-regimes" border className="!py-8">
        <SlideHeading>Navigating Divergent Global AI and Privacy Regimes</SlideHeading>
        <div className={`${THREE} ${LARGE}`}>
          <Ruled><P>The European Union enforces strict opt-in consent under GDPR, platform contestability under the DMA, and risk-tiered obligations under the EU AI Act.</P></Ruled>
          <Ruled><P>Canada combines federal privacy and anti-spam rules with stringent provincial statutes such as Quebec&apos;s Law 25 on automated decision transparency.</P></Ruled>
          <Ruled><P>The United States blends state privacy statutes with federal deceptive-practice enforcement, while China mandates strict data localization and algorithm registration.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Building modular <Term>privacy-by-design</Term> data architectures anchored to high consent and auditability standards lowers cross-border compliance friction.</p>
      </Slide>

      <Slide id="auditing-country-of-origin-and-cultural-biases-in-ai-recommendations" border className="!py-6" exercise={exercise["auditing-country-of-origin-and-cultural-biases-in-ai-recommendations"]}>
        <SlideHeading className="!mb-5">Auditing Country-of-Origin and Cultural Biases in AI Recommendations</SlideHeading>
        <Sandwich
          top={[
            <>Commercial large language models trained heavily on English Western web corpora exhibit measurable <Term>cultural skews</Term> and country-of-origin biases across global markets.</>,
            "Domestic challengers and non-US exporters can suffer systematic invisibility inside AI shopping shortlists when models default to dominant anglophone brands.",
          ]}
          plate={<AuditLab />}
          bottom={[
            <>Multinational marketing teams run statistically grounded <Term>multi-language behavioral audits</Term> across target regions to diagnose representation gaps (Wadi &amp; Fredette, 2025).</>,
            "Building authoritative local-language reviews, regional schema markup, and respected local trade citations improves shortlist equity in foreign markets.",
          ]}
        />
      </Slide>

      <Slide id="localization-beyond-translation-in-digital-and-ai-channels" border className="!py-8">
        <SlideHeading>Localization Beyond Translation in Digital and AI Channels</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Translating English advertising copy word for word into local languages fails when payment preferences, trust signals, and channel ecosystems differ structurally.</p>
        <div className={`mt-8 ${THREE} ${LARGE}`}>
          <Ruled><P>Checkout conversion collapses if an international site demands credit cards in markets dominated by local instant-payment rails, digital wallets, or cash on delivery.</P></Ruled>
          <Ruled><P>Product discovery also concentrates inside distinct regional <Term>super-apps</Term> and messaging ecosystems rather than identical search engines worldwide.</P></Ruled>
          <Ruled><P>Effective <Term>digital localization</Term> adapts payment methods, sizing units, customer-support norms, and local platform integrations alongside language.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-5-geopolitical-resilience-and-multi-local-risk-management"
        n={5}
        title="Geopolitical Resilience and Multi-Local Risk Management"
        lines={[
          "Sudden tariff wars, port blockades, sanctions, and nationalist consumer boycotts have ended the era of frictionless hyper-globalization.",
          "Resilient global marketing strategy builds supply and brand optionality before crises strike.",
        ]}
      />

      <Slide id="tariff-shocks-friend-shoring-and-brand-localization-hedges" border className="!py-8" exercise={exercise["tariff-shocks-friend-shoring-and-brand-localization-hedges"]}>
        <SlideHeading>Tariff Shocks, Friend-Shoring, and Brand Localization Hedges</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>Sudden bilateral tariffs force low-differentiation exporters to absorb steep margin compression, whereas high-equity brands retain greater <Term>pricing pass-through</Term> power.</P></Ruled>
            <Ruled><P>Regionalizing production footprints (&quot;<Term>local-for-local</Term>&quot; supply) insulates retail availability and landed pricing against sudden border duties.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Calibrating how prominently corporate national origin is emphasized relative to local employment, local R&amp;D, and respected local sub-brands hedges geopolitical boycotts.</P></Ruled>
            <Ruled><P>Multi-tier global portfolios preserve strategic flexibility across shifting trade blocs.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="scenario-planning-for-cross-border-macro-shocks" border className="!py-8">
        <SlideHeading>Scenario Planning for Cross-Border Macro Shocks</SlideHeading>
        <div className={SIDE}>
          <p className={BIG}>Traditional single-point annual forecasts break down when currency devaluations, export controls, or shipping-lane closures strike mid-year.</p>
          <div className={`${STACK} ${LARGE}`}>
            <Ruled><P><Term>Scenario planning</Term> constructs three or four plausible macro-geopolitical futures and pre-designs pricing corridors, sourcing switches, and SKU adaptations for each.</P></Ruled>
            <Ruled><P>Pre-negotiating alternative regional suppliers and flexible pack-size tiers allows country managers to act within weeks rather than freezing during volatility.</P></Ruled>
            <Ruled><P><Term>Geographic portfolio diversification</Term> balances mature stable-currency cash cows against higher-growth, higher-volatility emerging markets.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="discussion-auditing-green-claims-and-global-ai-visibility-for-an-apparel-exporter" border className="!py-8">
        <SlideHeading>Discussion: Auditing Green Claims and Global AI Visibility for an Apparel Exporter</SlideHeading>
        <Discussion
          scenario={"A Montreal outerwear brand exports to France, Germany, and the United States. Its marketing team wants to launch a global winter campaign headlined \"Net-Zero Eco-Parka\" based on purchasing inexpensive forestry carbon offsets, while noticing that French and German AI shopping assistants rarely mention the brand compared with European and US rivals."}
          question={"Advise the CEO on: (a) the legal and reputational perils of the \"Net-Zero Eco-Parka\" claim under Canadian and EU rules and how to reframe it honestly, and (b) a concrete action plan to diagnose and lift the brand's visibility in French and German human and agentic channels."}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "International market selection requires measuring Cultural, Administrative, Geographic, and Economic (CAGE) distance rather than chasing raw population size.",
            "Market entry modes (exporting, licensing/franchising, joint ventures, wholly owned subsidiaries) trade off capital risk and speed against quality control, IP protection, and margin capture.",
            "Effective \"glocal\" strategy standardizes core platforms and quality while adapting pack sizes, price corridors (preventing gray-market arbitrage), channels, and messaging to local realities, including harnessing reverse innovation.",
            "Mainstream sustainability strategy succeeds when ecological improvements co-deliver tangible private buyer benefits (cost savings, durability, B2B Scope 3 compliance) and circular revenue streams, backed by rigorous scientific substantiation free of greenwashing.",
            "Global AI-mediated strategy must navigate divergent regional privacy/AI laws (EU AI Act, GDPR, Quebec Law 25, CCPA) and proactively audit and counter country-of-origin and language biases in LLM brand recommendations (Wadi & Fredette, 2025).",
            "Geopolitical resilience pairs regional supply optionality with authentic local stakeholder integration.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
