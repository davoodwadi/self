# AI as synthetic respondents and surrogate consumers

Draft for a 30-minute interview at the Haskayne School of Business, University of Calgary (14 main slides paced for 12 to 15 minutes of presenting, plus backup slides for Q&A). Anchored on the new *Marketing Science* preprint under review and paired with the *JAMS* major revision. Scientific terms follow the manuscripts exactly.

---

Candidate for Assistant Professor in Marketing, Haskayne School of Business, University of Calgary

# AI as synthetic respondents and surrogate consumers

**Davood Wadi, PhD** (Marketing, AI specialization, HEC Montréal)
- Researcher, McGill Centre for the Convergence of Health and Economics, McGill University
- Research Collaborator, General Motors R&D

---

Research agenda

# Empirical methods and behavioral theory for AI-mediated markets

| Project | Venue | Status |
|---|---|---|
| **AI as synthetic respondents** | | |
| Choice-trained decision models for conjoint inference | *Marketing Science* | Under review |
| Monte-Carlo evaluation of LLMs | *Findings of EMNLP* | Published 2025 |
| Token-level attitude measurement | *ACL 2027* | In preparation |
| **AI as surrogate consumers** | | |
| Pricing cues and information search | *JAMS* | Major revision |
| Principal-agent sponsorship bias | *JBR* | Under review |
| Search ranking and position bias | *Marketing Letters* | Under review |
| **Behavioral foundation** | | |
| Performance-contingent incentives for online reviews | *JRIM* | Published 2026 |
| Altruistic and financial appeals for online reviews | *JECR* | Published 2026 |

---

Training decision models for simulating human respondents (*Marketing Science*, under review)

# Decision models versus generative LLMs

[comparison figure, the full Electricity choice task as respondents saw it (instructions, question, options table) feeding both: (a) generative LLM, backbone, vocabulary head, token loop, draws 1, 2 to K, p̂ with sampling error; (b) decision model, same backbone, pointer head scores, softmax, p(θ)]

---

Training decision models for simulating human respondents (*Marketing Science*, under review)

# Off-the-shelf foundation models bias econometric inference

[choice-distribution figure, Drones: human respondents vs. off-the-shelf decision model; a click toggles the low-entropy task (default) and the high-entropy task]

---

Training decision models for simulating human respondents (*Marketing Science*, under review)

# Choice training as conditional maximum likelihood estimation

[training figure after Figure 1 panel c: (a) stack of historical records, each a choice task with one respondent's outlined choice; (b) the task c_t enters the decision model θ, giving p(θ); (c) the observed choice y enters the cross-entropy with p(θ), which updates θ]

---

Training decision models for simulating human respondents (*Marketing Science*, under review)

# Part-worth error on unseen studies

[results chart, Figure 3: part-worth MSE across the 6 held-out test studies for off-the-shelf and Drones + Electricity at 0.8B, 4B, and 9B]

---

Training decision models for simulating human respondents (*Marketing Science*, under review)

# Human pilot calibration

- **Weighted average** $\boldsymbol{\beta}(\lambda) = (1 - \lambda)\,\boldsymbol{\beta}_{\theta} + \lambda\,\boldsymbol{\beta}_{n}$ $\boldsymbol{\beta}_{\theta}$ decision model $\boldsymbol{\beta}_{n}$ human pilot
- **Expected squared error** $\mathrm{MSE}(\lambda) \approx (1 - \lambda)^2 B_\theta^2 + \lambda^2 V_n$ $B_\theta^2$ squared bias $V_n$ sampling MSE
- **Oracle pilot weight** $\lambda^* = \frac{B_\theta^2}{B_\theta^2 + V_n}$
- **Empirical Bayes estimator** $\begin{aligned} \hat{\lambda} &= \frac{\max(D^2 - \hat{V}_n,\, 0)}{\max(D^2 - \hat{V}_n,\, 0) + \hat{V}_n} \\[14pt] \boldsymbol{\beta}_{\mathrm{EB}} &= (1 - \hat{\lambda})\,\boldsymbol{\beta}_{\theta} + \hat{\lambda}\,\boldsymbol{\beta}_{n} \end{aligned}$ $D^2$ squared discrepancy $\hat{V}_n$ jackknife estimate

[interactive calibration plate, Figure 4 and Web Appendix D: MSE vs. human pilot size across held-out studies comparing human pilot alone, off-the-shelf + pilot, and choice-trained + pilot, with the effective sample size marked on the axis]

---

Shopping by Algorithm (*JAMS*, major revision)

# Pricing cues and AI shopping agents

- **Pricing cues** Just-below pricing and promotional framing were engineered to exploit human bounded rationality.
- **Prior work** LLMs behave both rationally and heuristically, and heuristic-like behavior is treated as a static defect learned in training.
- **Our proposal** Heuristic-like choice depends on the information the AI agent holds when it chooses, shaped by retailers (the cost of retrieving product attributes) and by consumers (the goal prompt).

[two coffees on a shelf, full information: Coffee A $4.99 for 10 oz, Coffee B $5.00 for 11 oz]

- **Coffee A** $4.99 for 10 oz
- **Coffee B** $5.00 for 11 oz

---

Shopping by Algorithm (*JAMS*, major revision)

# Tool-Lab: information-board process tracing for AI shopping agents

- Product attributes placed behind costly tool calls (`inspect_cell`). The AI agent calls `submit_choice` to finalize its choice.
- 2 (Acquisition cost: $0 vs. $10) × 2 (Goal prompt: specific vs. vague), across 8 LLMs

[interactive Tool-Lab board, with goal prompt and acquisition cost toggles]

---

Shopping by Algorithm (*JAMS*, major revision)

# Pricing-cue susceptibility under acquisition costs

[bars: choice optimality by goal prompt and acquisition cost, Study 1: 0.94, 0.83, 0.89, 0.29]

- **For firms** Price cues are still effective for AI as shoppers.
- **For consumers** A specific goal prompt preserves diagnostic acquisition and choice optimality.
- **For retailers** The information architecture of online marketplaces should be designed in a way that reduces friction in information acquisition.

---

Future research at Haskayne

# Five-year agenda

- **Distributional silicon sampling** Train decision models on segment-level marginal distributions to approximate consumer heterogeneity across segments on unseen marketing studies.
- **Storefront design for delegated shoppers** Model dynamic pricing, attribute accessibility, and ranking algorithms in multi-agent marketplaces alongside human consumers.
- **Algorithmic auditing and governance** Combine token-level measurement and context distillation to detect and remove undisclosed conflicts of interest in retail media and digital health.
- **Funding and partnerships** Pursue SSHRC Insight Development and Insight Grants, plus NSERC Alliance and Mitacs Accelerate building on my General Motors R&D collaboration.

---

Teaching

# Courses in marketing analytics and AI

- **Courses developed** [Applications of AI in Business](/courses/ai-in-business), [Marketing Research and Analytics](/courses/marketing-research-analytics), [Digital Marketing and E-commerce](/courses/digital-marketing-ecommerce), [Marketing Strategy](/courses/marketing-strategy), [Consumer Behaviour](/courses/consumer-behavior), [Digital Transformation](/courses/digital-transformation), [Introduction to Marketing](/courses/intro-marketing)
- **Teaching experience** MBA courses at UCW, graduate Machine Learning at HEC Montréal, executive programs with MIT Professional Education, Johns Hopkins, UT Austin, and Microsoft
- **Teaching tools** [`davoodwadi.com/courses`](/courses) [*Anchor*](https://anchor.davoodwadi.com) [*Spreed.dev*](https://spreed.dev) [*Behavioral-LLM*](https://behavioral-llm.com)

[four live previews of the tools' landing pages, two by two, each captioned with its linked name]

---

# Thank you.

**Davood Wadi**

- Email: davood.wadi@hec.ca
- Website: davoodwadi.com
- Courses: davoodwadi.com/courses

---

Training decision models for simulating human respondents (*Marketing Science*, under review)

# Empirical choice studies

| Dataset | Attributes | $K$ | $N$ | Tasks |
|---|---|--:|--:|--:|
| *Training:* 2 × 2 design across `KEV-0.8B`, `4B`, and `9B` | | | | |
| Electricity (Wu 2025) | Monthly bill, renewable share, local renewables | 2 | 1,861 | 18,591 |
| Drones (Berke et al. 2023) | Delivery fee, wait time, drone privacy | 2 | 3,625 | 36,297 |
| *Validation:* checkpoint selection by chance-normalized cross-entropy ($\mathrm{nCE}$) | | | | |
| Flights (Goldfarb et al. 2026) | Ticket price, sustainable aviation fuel, airline, baggage, legroom, seat | 2 | 1,000 | 5,000 |
| EV adoption (Forsythe et al. 2023) | Vehicle price, operating cost, powertrain and range, brand origin, fast charging, acceleration | 3 | 1,626 | 24,390 |
| *Held-out test:* unseen in training and checkpoint selection, evaluated on y-standardized OLS part-worth error ($\mathrm{MSE}_\beta$) | | | | |
| Consumer rights (Kantorowicz-Reznichenko et al. 2026) | Laptop and laundry price, brand, specs, warranty, privacy, liability, conflict resolution | 2 | 2,242 | 26,823 |
| AI & offshoring (Magistro et al. 2026) | Smartphone price, customer service, factory, and data science jobs | 5 | 5,525 | 21,005 |
| Vaccine incentives (Kreps et al. 2021) | Co-pay or cash incentive, efficacy, mild side effects, FDA approval, manufacturer | 2 | 1,096 | 7,672 |
| Vaccine attributes (Kreps et al. 2020) | Efficacy, duration, side effects, FDA approval, origin, endorsements | 3 | 1,971 | 9,855 |
| Food labels (Grummon et al. 2025) | Front-of-package warning labels (6 arms) | 3 | 5,633 | 33,798 |
| Vending choice (Grummon et al. 2023) | Front-of-package beverage and snack labels (4 systems) | 16 | 7,943 | 15,886 |

$K$: response options per task. $N$: respondents.

---

Training decision models for simulating human respondents (*Marketing Science*, under review)

# Choice distributions on unseen high- and low-entropy tasks

- **High-entropy tasks**
- **Low-entropy tasks**
- **Effective sample size**

[Figure 2: human choice shares vs. off-the-shelf and choice-trained KEV-9B on high- and low-entropy tasks in Drones and Food labels]

---

Whom Do AI Agents Serve? (*JBR*, under review)

# Delegating principal and sponsored listings

- **Persuasion knowledge**
- **Role adoption**
- **Design** 2 (Sponsorship: organic vs. sponsored) × 2 (Principal: consumer vs. platform delegation)

[interactive design plate: system prompt by principal, matched target and competitor listings, "Platform Sponsor" tag on the target when sponsored]

---

Whom Do AI Agents Serve? (*JBR*, under review)

# Delegation, skepticism, and the sponsorship penalty

- **Target choice** Study 1, Gemini 3.1 Pro
- **Pre-choice skepticism**
- **Moderated mediation** PROCESS Model 8

[bars for 2 × 2 target choice share and moderated mediation path diagram]

---

Whom Do AI Agents Serve? (*JBR*, under review)

# Consumer-aligned training for role-induced sponsorship bias

- **Decision models** Study 1, Latin-square hotel stimuli
- **Consumer-aligned training** Study 3, `KEV-9B` trained on non-hotel retail categories

[bars: KEV-9B sponsorship penalty under consumer and platform delegation at baseline, and under platform delegation after consumer-aligned training]

---

Does Rank Still Matter? (*Marketing Letters*, under review)

# Search ranking under AI delegation

- **Simulated hotel search** Randomized listing order, human benchmark (Ursu 2018)
- **Tool calls** `inspect` and `submit_choice`
- **Scale** LLMs × reasoning-effort levels, repeated Monte-Carlo sessions

---

Does Rank Still Matter? (*Marketing Letters*, under review)

# Lost-in-the-middle effect in AI agent search

- **Inspection pattern**
- **Reasoning effort**
- **Cost tradeoff**

[interactive position curve comparing human inspection and AI agent inspection across ranks 1 to 100 by reasoning effort]

---

Measurement foundation (*Findings of EMNLP 2025*, with Marc Fredette)

# A Monte-Carlo sampling framework for reliable behavioral evaluation of LLMs

- **Problem** `pass@1` evaluation
- **Framework** Unbiased, consistent, asymptotically normal Monte-Carlo mean of $K$ draws
- **Sample size** Smallest $K$ powered for small effects

[interactive anchoring prompt: 1 response vs. 10 and 100 sampled responses with 95% CIs]

---

Measurement foundation (*ACL 2027*, in preparation, with Mohsen Ghodrat & Matthew Philp)

# Every Token Counts: exact Likert-scale distributions in one forward pass

- **Zero sampling error** Token log-probabilities
- **Diagnostics** Failure rate and ordinal consensus
- **Construct inference** Exact scale-score distributions and distributional ANOVA

[interactive Likert item: 10 and 100 sampled draws against the exact token-probability distribution]

---

Behavioral foundation (*JECR* 2026, *JRIM* 2026)

# Prosocial messaging and financial incentives in online product reviews

- **Social Exchange Theory** "Help the company" versus "help other customers" (*JECR* 2026)
- **Self-Determination Theory** Performance-contingent incentives (*JRIM* 2026)
