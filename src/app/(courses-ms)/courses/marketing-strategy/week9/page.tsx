"use client";

import React from "react";
import { SlideDeck, Slide, Title, Subtitle } from "@/components/slide-components/SlideComponents";
import { createExerciseLookup, type ExerciseInput } from "@/lib/course-exercise";
import { Plate, P, Term, Ruled, SlideHeading, Numbered, PartHead, Discussion, Statement } from "../_visuals/kit";
import exercisesData from "./exercises.json";
import { AccountMatrix, BuyingCenter, DemandWhip, ShortlistFunnel, TcoLab } from "./visuals";

const exercise = createExerciseLookup(exercisesData as ExerciseInput[]);
const BIG = "type-h2 !font-normal !text-[clamp(1.18rem,1.65vw,1.42rem)] !leading-snug";
/** Text-only slides set their sentences a step larger. */
const LARGE = "[&_p]:!text-[1.2rem]";
const TWO = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-2";
const THREE = "grid w-full items-start gap-x-10 gap-y-5 md:grid-cols-3";
const STACK = "grid content-start gap-4";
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

export default function Week9Page() {
  return (
    <SlideDeck label="Week 9">
      <Slide id="title-slide" align="center">
        <Subtitle variant="hero">Week 9: Marketing Strategy</Subtitle>
        <Title className="mt-6 !max-w-[24ch]">Business-to-Business (B2B) Marketing Strategy and Key Account Management</Title>
        <p className="type-caption mt-2">Davood Wadi, PhD</p>
        <p className="type-quote mt-10 max-w-[56ch] !text-[clamp(1.2rem,1.8vw,1.6rem)]">
          Business-to-business marketing strategy wins multi-stakeholder enterprise deals by quantifying total economic value, orchestrating buying centers, and aligning marketing, sales, and digital procurement.
        </p>
      </Slide>

      <Slide id="why-b2b-markets-require-a-distinct-strategic-playbook" border className="!py-8">
        <SlideHeading>Why B2B Markets Require a Distinct Strategic Playbook</SlideHeading>
        <p className={`${BIG} max-w-[68ch]`}>Although consumer brands dominate everyday media visibility, <Term>business-to-business (B2B)</Term> transactions across raw materials, industrial equipment, enterprise software, logistics, and professional services exceed B2C volume in total economic activity.</p>
        <div className={`mt-8 ${TWO} ${LARGE}`}>
          <Ruled><P>Applying mass-market B2C playbooks blindly to enterprise markets fails because organizational buyers face different incentives, risk exposures, and governance rules than individual shoppers.</P></Ruled>
          <Ruled><P>Whereas a dissatisfied consumer loses $12 on a bad shampoo purchase, an operations vice president who selects a faulty factory robotics vendor risks millions in plant downtime and career termination.</P></Ruled>
        </div>
        <p className={`${BIG} mt-10 max-w-[68ch]`}>Consequently, B2B strategy centers on <Term>risk reduction</Term>, verifiable economic return, multi-actor consensus building, and multi-year account partnership.</p>
      </Slide>

      <Slide id="structural-characteristics-of-b2b-demand" border className="!py-6" exercise={exercise["structural-characteristics-of-b2b-demand"]}>
        <SlideHeading className="!mb-5">Structural Characteristics of B2B Demand</SlideHeading>
        <Sandwich
          top={[
            <><Term>Derived demand</Term> means that B2B demand ultimately stems from downstream consumer or public-sector demand: industrial aluminum suppliers cannot stimulate aircraft orders simply by running consumer billboards.</>,
            <><Term>Price inelasticity</Term> at the industry level often coexists with fierce price elasticity at the vendor level: an automaker still buys braking systems if steel rises 8 percent, yet switches brake suppliers over a 2 percent bid gap if offerings appear identical.</>,
          ]}
          plate={<DemandWhip />}
          bottom={[
            <><Term>Customer concentration</Term> follows a steep Pareto distribution in which ten enterprise accounts may represent 60 percent of a supplier&apos;s total revenue, giving major buyers immense bargaining leverage.</>,
            <><Term>Formal procurement processes</Term> enforce competitive Requests for Proposals (RFPs), compliance audits, multi-month pilot trials, and multi-year service-level agreements (SLAs).</>,
          ]}
        />
      </Slide>

      <PartSlide
        id="part-1-orchestrating-the-organizational-buying-center"
        n={1}
        title="Orchestrating the Organizational Buying Center"
        lines={[
          "Businesses do not sign contracts: coalitions of individuals inside an organization evaluate, debate, and approve purchases collectively.",
          <>Webster and Wind&apos;s <Term>Buying Center</Term> framework maps the distinct roles and conflicting priorities inside an enterprise customer.</>,
        ]}
      />

      <Slide id="roles-and-conflicting-incentives-in-the-buying-center" border className="!py-6" exercise={exercise["roles-and-conflicting-incentives-in-the-buying-center"]}>
        <SlideHeading className="!mb-5">Roles and Conflicting Incentives in the Buying Center</SlideHeading>
        <Sandwich
          top={[
            <><Term>Initiators and End Users</Term> care primarily about daily ease of use, reliability, minimal disruption to habits, and workflow speed.</>,
            <><Term>Technical Evaluators</Term> (IT security, engineering, legal compliance) hold veto power and judge vendors on architecture standards, regulatory certifications (SOC 2, ISO), and integration safety.</>,
          ]}
          plate={<BuyingCenter />}
          bottom={[
            <>The <Term>Economic Buyer</Term> holds ultimate P&amp;L budget authority and cares about strategic business outcomes, payback period, and opportunity cost of capital.</>,
            <><Term>Procurement Officers</Term> (Gatekeepers) are frequently evaluated and bonused on negotiated unit-price reductions, standardized contract terms, and multi-vendor risk diversification.</>,
            <><Term>Internal Champions</Term> are insiders who believe in the vendor&apos;s solution and spend personal political capital navigating internal objections when the vendor&apos;s sales rep is not in the room.</>,
          ]}
        />
      </Slide>

      <Slide id="adapting-strategy-across-buyclasses" border className="!py-8">
        <SlideHeading>Adapting Strategy Across Buyclasses</SlideHeading>
        <ol className={`${THREE} ${LARGE}`}>
          <li className="min-w-0"><Numbered n={1}><Ruled><P>A <Term>straight rebuy</Term> reorders routine, proven supplies automatically from approved incumbents, favoring frictionless digital integration and reliability.</P></Ruled></Numbered></li>
          <li className="min-w-0"><Numbered n={2}><Ruled><P>A <Term>modified rebuy</Term> re-opens specifications, pricing, or delivery terms due to cost pressure or new technology, creating an entry wedge for challengers.</P></Ruled></Numbered></li>
          <li className="min-w-0"><Numbered n={3}><Ruled><P>A <Term>new-task purchase</Term> occurs when an organization buys a complex system for the first time, involving large committees and consultative education.</P></Ruled></Numbered></li>
        </ol>
        <p className={`${BIG} mt-10 max-w-[64ch]`}>Matching sales effort to the customer&apos;s buyclass prevents overspending on locked-in straight rebuys and under-supporting high-stakes new-task evaluations.</p>
      </Slide>

      <Slide id="diagnosing-political-risk-and-status-quo-bias-in-enterprise-deals" border className="!py-8">
        <SlideHeading>Diagnosing Political Risk and Status-Quo Bias in Enterprise Deals</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P>In enterprise B2B pipelines, vendors lose more qualified opportunities to &quot;<Term>no decision</Term>&quot; (staying with legacy manual workarounds) than to rival competitors.</P></Ruled>
            <Ruled><P><Term>Status-quo bias</Term> arises because personal blame for a failed new implementation far outweighs personal reward for a successful 15 percent cost reduction.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Effective B2B positioning quantifies the compounding <Term>cost of inaction</Term> alongside the return on investment of adopting the new solution.</P></Ruled>
            <Ruled><P>Bounded pilot deployments in a single plant or division lower perceived career risk enough to unlock organizational consensus.</P></Ruled>
          </div>
        </div>
      </Slide>

      <PartSlide
        id="part-2-value-based-b2b-selling-and-total-cost-of-ownership"
        n={2}
        title="Value-Based B2B Selling and Total Cost of Ownership"
        lines={[
          "When procurement officers force suppliers into an apples-to-apples unit-price auction, differentiated B2B firms lose unless they reframe the conversation around total lifecycle economics.",
          <><Term>Value-based B2B strategy</Term> documents quantifiable financial impact tailored to each stakeholder in the buying center.</>,
        ]}
      />

      <Slide id="quantifying-total-cost-of-ownership-tco-and-client-roi" border className="!py-8" exercise={exercise["quantifying-total-cost-of-ownership-tco-and-client-roi"]}>
        <SlideHeading>Quantifying Total Cost of Ownership (TCO) and Client ROI</SlideHeading>
        <div className={FIGURE_LEFT}>
          <Plate><TcoLab /></Plate>
          <div className="grid content-start gap-3">
            <Ruled><P>Upfront acquisition price is often a small fraction of an industrial or software asset&apos;s full lifecycle cost.</P></Ruled>
            <Ruled><P><Term>Total Cost of Ownership (TCO)</Term> sums purchase price plus installation, training, energy, consumables, maintenance, unplanned downtime, and disposal.</P></Ruled>
            <Ruled><P>A compressor priced 25 percent above a budget import delivers lower TCO when superior efficiency and uptime cut electricity bills and line stoppages.</P></Ruled>
            <Ruled><P>Best-in-class B2B marketers co-create <Term>audited value case histories</Term> using telemetry from reference clients rather than relying on generic ROI claims.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="performance-guarantees-and-outcome-linked-b2b-contracts" border className="!py-8">
        <SlideHeading>Performance Guarantees and Outcome-Linked B2B Contracts</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Skeptical CFOs and procurement teams discount vendor TCO spreadsheets heavily when suppliers bear zero financial downside if savings fail to materialize.</p>
        <div className={`mt-8 ${THREE} ${LARGE}`}>
          <Ruled><P><Term>Service-level agreements (SLAs)</Term> with explicit uptime credits, milestone rollout gates, or shared-savings fee tiers convert abstract promises into credible commitments.</P></Ruled>
          <Ruled><P>Because a low-quality competitor cannot afford to match a 99.95 percent uptime guarantee without incurring severe penalties, guarantees act as a <Term>separating signal</Term>.</P></Ruled>
          <Ruled><P>Structuring outcome-linked clauses requires clear baseline measurement and contractual guardrails specifying customer operating responsibilities.</P></Ruled>
        </div>
      </Slide>

      <Slide id="reference-customers-thought-leadership-and-de-risking-adoption" border className="!py-8">
        <SlideHeading>Reference Customers, Thought Leadership, and De-Risking Adoption</SlideHeading>
        <div className="grid w-full items-start gap-x-12 gap-y-6 lg:grid-cols-[5fr_6fr]">
          <p className={BIG}>Because B2B buyers face <Term>asymmetric career risk</Term> (&quot;nobody gets fired for buying the safe leader&quot;), unverified marketing claims carry little weight in enterprise committees.</p>
          <div className={`${STACK} ${LARGE}`}>
            <Ruled><P>Strategic B2B content marketing invests in peer-verified case studies, independent industry analyst validation (Gartner, Forrester), benchmark white papers, and executive peer roundtables.</P></Ruled>
            <Ruled><P>Securing three marquee <Term>lighthouse clients</Term> in a target vertical dramatically lowers customer acquisition cost and shortens sales cycles for every subsequent prospect in that industry.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="discussion-winning-an-enterprise-hospital-software-tender-against-a-cheaper-rival" border className="!py-8">
        <SlideHeading>Discussion: Winning an Enterprise Hospital Software Tender Against a Cheaper Rival</SlideHeading>
        <Discussion
          scenario={"Your firm sells clinical nurse-scheduling software priced at $450,000 per year that demonstrably cuts costly agency overtime by 18 percent and reduces nurse turnover. During final contract negotiations at a regional hospital network, the Chief Nursing Officer strongly favors your platform, IT has approved security, but the VP of Procurement threatens to award the contract to a $290,000 competitor unless you match its price."}
          question={"Map the buying center dynamics here and design a response that equips your internal champion and satisfies Procurement's performance metrics without slashing your headline price by 35 percent."}
        />
      </Slide>

      <PartSlide
        id="part-3-key-account-management-and-sales-force-strategy"
        n={3}
        title="Key Account Management and Sales-Force Strategy"
        lines={[
          "In B2B firms, the sales force frequently accounts for the largest single share of the total marketing and commercial budget.",
          "Treating marketing and sales as rival fiefdoms destroys strategic coherence.",
        ]}
      />

      <Slide id="transactional-selling-versus-key-account-management-kam" border className="!py-8" exercise={exercise["transactional-selling-versus-key-account-management-kam"]}>
        <SlideHeading>Transactional Selling Versus Key Account Management (KAM)</SlideHeading>
        <div className={FIGURE_RIGHT}>
          <div className="grid content-start gap-3">
            <Ruled><P>Not every B2B customer wants or justifies an expensive field account executive: deploying $200,000-per-year enterprise reps onto $5,000 transactional accounts bankrupts unit economics.</P></Ruled>
            <Ruled><P>Transactional digital self-serve and inside sales handle standardized, smaller accounts efficiently.</P></Ruled>
            <Ruled><P><Term>Key Account Management (KAM)</Term> dedicates cross-functional teams (account director, solutions architect, customer success manager, executive sponsor) to the small tier of strategic enterprise clients with massive multi-year expansion potential.</P></Ruled>
            <Ruled><P>Effective KAM transforms a narrow vendor-purchaser dynamic (one salesperson talking to one procurement buyer) into a &quot;<Term>diamond</Term>&quot; relationship linking R&amp;D, operations, and leadership across both organizations.</P></Ruled>
          </div>
          <Plate><AccountMatrix /></Plate>
        </div>
      </Slide>

      <Slide id="territory-design-quotas-and-sales-incentive-alignment" border className="!py-8" exercise={exercise["territory-design-quotas-and-sales-incentive-alignment"]}>
        <SlideHeading>Territory Design, Quotas, and Sales Incentive Alignment</SlideHeading>
        <Statement className="!max-w-[40ch]">Sales-force behavior follows the compensation formula with mathematical precision.</Statement>
        <div className={`mt-10 ${TWO} ${LARGE}`}>
          <Ruled><P>Paying commissions purely on gross top-line bookings incentivizes reps to grant maximum unauthorized discounts and promise unrealistic delivery timelines that erode company margin and trigger Year 2 churn.</P></Ruled>
          <Ruled><P><Term>Strategic incentive design</Term> ties variable compensation to gross margin dollars, multi-year contract quality, or post-onboarding retention milestones, balanced across base salary (stability during long cycles) and commission (performance drive).</P></Ruled>
        </div>
      </Slide>

      <Slide id="aligning-account-based-marketing-abm-with-sales-execution" border className="!py-8">
        <SlideHeading>Aligning Account-Based Marketing (ABM) With Sales Execution</SlideHeading>
        <div className={`${THREE} ${LARGE}`}>
          <Ruled><P>Traditional lead-volume marketing floods sales reps with thousands of low-intent white-paper downloads (&quot;Marketing Qualified Leads&quot;), causing reps to ignore marketing leads entirely.</P></Ruled>
          <Ruled><P><Term>Account-Based Marketing (ABM)</Term> flips the funnel: marketing and sales jointly select a named list of 100 high-fit target enterprises and orchestrate personalized research, executive events, and role-specific content across all members of each target account&apos;s buying center.</P></Ruled>
          <Ruled><P>Shared pipeline revenue metrics (pipeline velocity, win rate in named accounts, net dollar expansion) replace finger-pointing over lead counts.</P></Ruled>
        </div>
      </Slide>

      <PartSlide
        id="part-4-ai-procurement-agents-and-machine-screened-b2b-tenders"
        n={4}
        title="AI Procurement Agents and Machine-Screened B2B Tenders"
        lines={[
          "Just as consumers increasingly delegate product search to shopping assistants, enterprise procurement departments are rapidly deploying autonomous AI agents to screen vendors, score RFPs, and negotiate routine contracts.",
          <>B2B go-to-market strategy must adapt to a buying center that now includes a <Term>machine gatekeeper</Term>.</>,
        ]}
      />

      <Slide id="how-enterprise-ai-procurement-agents-filter-the-vendor-shortlist" border className="!py-6" exercise={exercise["how-enterprise-ai-procurement-agents-filter-the-vendor-shortlist"]}>
        <SlideHeading className="!mb-5">How Enterprise AI Procurement Agents Filter the Vendor Shortlist</SlideHeading>
        <Sandwich
          top={[
            "Modern enterprise buyers already complete 60 to 70 percent of vendor research digitally before speaking to a human sales rep.",
            <>Increasingly, corporate procurement teams use <Term>AI agents</Term> to ingest 200-page RFP responses, verify security and ESG compliance certifications, cross-check G2/Gartner peer reviews, and flag non-standard contract clauses automatically.</>,
          ]}
          plate={<ShortlistFunnel />}
          bottom={[
            <>Vendors that hide basic technical specifications, integration limits, security documentation, or pricing structures behind mandatory &quot;Book a Demo to Learn More&quot; walls risk getting filtered out during automated Stage 1 shortlist generation!</>,
            <>Making verifiable technical documentation, transparent compliance trust centers, and TCO benchmarks <Term>machine-readable</Term> gets the firm into the final three, where consultative human relationships win the deal.</>,
          ]}
        />
      </Slide>

      <Slide id="automated-tail-spend-negotiation-versus-strategic-human-partnership" border className="!py-8">
        <SlideHeading>Automated Tail-Spend Negotiation Versus Strategic Human Partnership</SlideHeading>
        <NumberedGrid
          items={[
            <>Large enterprises increasingly deploy autonomous negotiation bots to negotiate payment terms and unit prices across thousands of standardized <Term>tail-spend</Term> suppliers.</>,
            <>Allowing an offering to become an undifferentiated tail-spend commodity exposes the vendor to machine-to-machine <Term>reverse auctions</Term> that compress margins.</>,
            "Moving up the value stack into co-engineered workflows, joint intellectual property, and embedded analytics escapes automated commodity procurement.",
            "Strategic suppliers earn executive sponsorship by solving revenue-generating or mission-critical risk problems rather than selling interchangeable inputs.",
          ]}
        />
      </Slide>

      <Slide id="equipping-human-champions-for-hybrid-ai-human-buying-committees" border className="!py-8">
        <SlideHeading>Equipping Human Champions for Hybrid AI-Human Buying Committees</SlideHeading>
        <NumberedGrid
          cols="md:grid-cols-2 lg:grid-cols-4"
          items={[
            "Winning modern enterprise deals requires passing Stage 1 algorithmic compliance screening and persuading Stage 2 human committees in sequence.",
            "Public, structured technical documentation, transparent security trust centers, and clear pricing tiers ensure AI procurement agents shortlist the vendor accurately.",
            <>Once shortlisted, <Term>role-specific business cases</Term> equip the internal human champion to defend strategic ROI before the CFO and operating executives.</>,
            "Aligning digital self-serve transparency with high-trust consultative sales turns hybrid buying journeys into a competitive advantage.",
          ]}
        />
      </Slide>

      <PartSlide
        id="part-5-b2b-ecosystems-alliances-and-co-marketing"
        n={5}
        title="B2B Ecosystems, Alliances, and Co-Marketing"
        lines={[
          "Complex enterprise problems rarely get solved by a single standalone vendor.",
          "Strategic alliances and partner ecosystems multiply a B2B firm's market reach and credibility.",
        ]}
      />

      <Slide id="oem-partnerships-systems-integrators-and-co-branding" border className="!py-8">
        <SlideHeading>OEM Partnerships, Systems Integrators, and Co-Branding</SlideHeading>
        <div className={`${TWO} ${LARGE}`}>
          <div className={STACK}>
            <Ruled><P><Term>OEM ingredient branding</Term>, such as Intel Inside, builds end-buyer pull for an upstream component embedded inside a partner&apos;s finished machine.</P></Ruled>
            <Ruled><P><Term>Systems integrators</Term> and cloud hyperscaler marketplaces act as major distribution multipliers because clients draw down committed cloud budgets on vetted software.</P></Ruled>
          </div>
          <div className={STACK}>
            <Ruled><P>Clear partner <Term>rules of engagement</Term> govern account registration, co-selling commissions, and technical support handoffs to prevent channel friction.</P></Ruled>
            <Ruled><P>Ecosystem alliances succeed when joint integration measurably lowers deployment risk and time-to-value for shared enterprise customers.</P></Ruled>
          </div>
        </div>
      </Slide>

      <Slide id="managing-b2b-churn-and-multi-year-renewal-governance" border className="!py-8">
        <SlideHeading>Managing B2B Churn and Multi-Year Renewal Governance</SlideHeading>
        <p className={`${BIG} max-w-[64ch]`}>Enterprise retention is won or lost during the first ninety days of post-sale implementation onboarding rather than thirty days before contract expiry.</p>
        <div className={`mt-8 ${THREE} ${LARGE}`}>
          <Ruled><P>Tracking active seat utilization, workflow adoption depth, and executive-sponsor job changes flags <Term>silent churn</Term> risk quarters in advance.</P></Ruled>
          <Ruled><P><Term>Quarterly Business Reviews (QBRs)</Term> document realized TCO savings against original pre-sale targets and surface adjacent expansion opportunities naturally.</P></Ruled>
          <Ruled><P>Linking customer success and account-management incentives to <Term>net dollar retention</Term> aligns the entire commercial team around multi-year client value.</P></Ruled>
        </div>
      </Slide>

      <Slide id="measuring-b2b-pipeline-health-and-customer-concentration-risk" border className="!py-8" exercise={exercise["measuring-b2b-pipeline-health-and-customer-concentration-risk"]}>
        <SlideHeading>Measuring B2B Pipeline Health and Customer Concentration Risk</SlideHeading>
        <div className="grid w-full max-w-[72rem] gap-8">
          <Ruled><p className={`${BIG} max-w-[64ch]`}>Healthy B2B strategy monitors pipeline coverage ratios by stage, average sales-cycle length, win rates by competitor, <Term>net revenue retention</Term> (expansion minus contraction and churn), and customer revenue concentration.</p></Ruled>
          <Ruled><p className={`${BIG} max-w-[64ch]`}>Whenever a single enterprise client exceeds 20 to 25 percent of total firm revenue, that client effectively dictates the supplier&apos;s product roadmap and pricing margins, making deliberate <Term>customer diversification</Term> a board-level strategic priority.</p></Ruled>
        </div>
      </Slide>

      <Slide id="discussion-adapting-go-to-market-strategy-for-machine-screened-enterprise-rfps" border className="!py-8">
        <SlideHeading>Discussion: Adapting Go-to-Market Strategy for Machine-Screened Enterprise RFPs</SlideHeading>
        <Discussion
          scenario={"A mid-market B2B logistics-software vendor historically relied on gated PDF brochures and charismatic field reps to win deals despite having outdated public documentation and opaque custom pricing. Over the past two quarters, its RFP shortlist invitation rate dropped by 40 percent as Fortune 1000 supply-chain teams adopted AI vendor-discovery and RFP-scoring tools."}
          question={"Outline a ninety-day strategic overhaul across public technical transparency, packaging/pricing clarity, peer-review ecosystems, and sales-force redeployment to win across both Stage 1 AI screening and Stage 2 human executive evaluation."}
        />
      </Slide>

      <Slide id="key-takeaways" border className="!py-8">
        <SlideHeading>Key Takeaways</SlideHeading>
        <ol className="grid w-full gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "B2B marketing strategy operates under derived demand, high customer concentration, high buyer switching risk, and formal multi-stage tenders.",
            "Winning enterprise deals requires mapping the entire organizational buying center (users, technical evaluators, economic buyer, champion, procurement) and addressing each actor's distinct criteria.",
            "Value-based selling counters procurement price pressure by quantifying Total Cost of Ownership (TCO) savings and backing claims with audited peer case studies and performance guarantees.",
            "Account segmentation matches go-to-market cost to account potential, reserving dedicated Key Account Management (KAM) and Account-Based Marketing (ABM) for high-lifetime-value strategic accounts while tying sales commissions to realized margin and retention.",
            "As enterprise procurement deploys AI agents to shortlist vendors and score RFPs, B2B firms must pair machine-readable technical, compliance, and value documentation with deep human consultative relationships.",
            "Strategic ecosystems, cloud marketplaces, and customer diversification reduce acquisition friction and insulate B2B suppliers from concentrated buyer power.",
          ].map((takeaway, i) => (
            <li key={i} className="min-w-0"><Numbered n={i + 1}><Ruled><P>{takeaway}</P></Ruled></Numbered></li>
          ))}
        </ol>
      </Slide>
    </SlideDeck>
  );
}
