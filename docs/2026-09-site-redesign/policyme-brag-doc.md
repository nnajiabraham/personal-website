# PolicyMe Brag Document

# Part 1 — Personal Notes

> **How to use this section:** add new notes at the **top**, under the current quarter heading. Create a new `## Quarter` heading when the quarter rolls over. Write however you like — rough is fine. Part 2 is regenerated from this section, so this is the only part you need to maintain by hand.

> Order: newest → oldest. Role history is in Part 3\.

## Q4 2026

### Agents platform — ongoing

- MIB agent accuracy work — family-model focus, prompt release pipeline, eval runner (SOAI-256/257/267/273)  
  - Initial report from eval and testing   
    - Okay, I just had a chat with RGA on the initial 100 test cases and reconciled what I believe is the correct logic for our agent vs. what was coded by the RGA underwriters.  
    -   
    - And (not surprisingly), we were mostly right. It’s pretty crazy that RGA had an error (either missed/wrong code or reported an unnecessary code) in **44 out of the 100 cases**. I’m going to correct the codes for those cases and use the updated codes as our source of truth going forward.  
    -   
    - Overall, I feel very confident that our current logic is accurate, and RGA actually prefers our approach in many of these cases. I’ve also documented some guiding principles, and Jen will share them with the RGA internal team so they can apply the same rules when coding going forward. This should make future testing and accuracy measurement much easier and more consistent.  
- Five9 post-call follow-up email agent — n8n pipeline, redaction Lambda, HubSpot task creation, security review response (SOAI-251/278)  
- Coder workspace governance — enrolled user audit, roles/groups, template access control (SOAI-133)  
- Cilium egress-deny finding — the `toFQDNs` deny rule never compiles to BPF maps; platform-wide, still open  
- Skills platform migration to selective install — shipped (SOAI-25)  
- QA/designer frontend code contribution research \+ Phase 1 PoC runbook (SOAI-283)  
- Cursor cost analysis — reverse-engineered rate card, model-swap scenarios  
- **Agents platform docs gap analysis \+ runbook** — audited docs against 4 colleague transcripts (\~29 threads), the existing runbook, and code/PR diffs. Found 11 recurring question themes, zero coverage of 4 subsystems, and READMEs contradicting code in 9 places. Drafted all 23 runbook pages (not yet published)  
- **Agents platform Q\&A visual explainer** — 16 questions across 4 themes, deep-linkable, sized for a 15–20 min slot  
- **Coder disconnect/disk investigation** — root cause: fixed 30GiB PVC vs 33 git clones (ENOSPC)  
- **Coder vs dotfiles conflict** — start scripts append into git-symlinked shell config every start; decision made, to pick up later  
- 

## Q2 2026

### Special AI Projects team (SOAI) — AI & agents platform

- Moved to the SOAI team, reporting to the CTO  
- **Rollout plan** — authored the 7-milestone org-wide plan to take the agents platform from POC to multi-team production  
- **Terraform module platform** — `global-pm-terraform-modules`, 12 module families, 21 semver tags, on-demand envs, N-1/90-day compat window (SOAI-55/161/168)  
- **Background agent infrastructure** — AgentCore runtimes, gateways, invokers, memory, network catalogue  
- **RDS with access control end to end** — shared AI Postgres, per-app databases, pgvector  
- **Langfuse — observability** — tracing rolled into the agent template and MIB; root-caused the \$0 spend / 0 input token bug (streaming path) (SOAI-58/153)  
- **Prompt management and promotion** — governed Langfuse prompt-release pipeline: pins, coordinator, eval runner, release gates (4 structural invariants at 100%, zero regression tolerance). Shipped for the MIB agent (45 files, \+4,698); generalization to a shared module still to come (SOAI-257/278)  
- **Evals** — six-category eval taxonomy (offline/CI-safe → online production); golden-eval harness shipped (evaluators, suites, release runner, gate checks). Categories E (trajectory) and F (online) not implemented (SOAI-257)  
- **CI/CD and deployments for agents** — decision: CircleCI orchestrates, CodeBuild executes. Replaces a shared CI IAM role that had grown to 9 inline policies with org-wide trust. Two scoped CodeBuild roles; CircleCI keeps a thin trigger role (\<2KB). Drift gate \+ plan review as independent PR gates; develop→dev, master→prod green/blue (SOAI-161/168/93)  
- **`template-pm-agents`** — the standard agent scaffold every new agent clones: FastAPI \+ Strands runtime, OpenTofu AgentCore stack, CI, architecture docs, prompt-release scaffold, 5 Strands guardrail hooks shipped by default (SOAI-153/243/257)  
- **SonarQube agent** — first production platform agent; polls issues, opens fix PRs (SOAI-93)  
- **MIB agent** — RAG over the 51k-row codebook, pgvector \+ HNSW, constrained generation (SOAI-168). Delivery: raised disclosure limit, Sentry wiring, hardcoded prompts → Langfuse for auditability (SOAI-242, Aug 2026); verified prod cross-account invoke path  
- **Prefill-home agent** — address → structured JSON prefill for home insurance applications. Another engineer created it; I did the Strands structured-output rewrite replacing the original implementation, the Langfuse tracing \+ ground-truth eval suite, and the CodeBuild CI delegation (89-file PR) (SOAI-77/143/161)  
- **Cove** — internal app platform (like Claude Artifacts but internal, more powerful, org-controlled). Did ideation, naming, system planning, architecture (+6 companion docs), MVP design options and the first POC/MVP. Day-to-day dev now with another engineer; I stay on technical decisions, architecture changes and PR review (PR \#3 reviewed, PR \#5 in progress) (SOAI-223/254)  
- **Coder workspace access control system, templates setup**  
  - Groups and users auth, onboarding system  
  - Denied services  
- **Skills platform** — plan to move from all-or-nothing cloning to selective install (SOAI-25)  
- **n8n workflow platform** — GitOps source of truth: 17 workflows, 6 team projects, 3 environments; promotion pipeline via source-control pull on merge; two development streams (standalone vs redacted-transcript consumer). Wrote the 23KB developer guide, the local Docker dev loop, and 4 architecture diagrams (SOAI-251/278/170)  
- **Agent runtime CloudWatch logging** — investigation: logging configured after runtime prep so bootstrap failures never reach CloudWatch; middleware with no try/finally so crashes skip the log line. Decision made, not yet a PR  
- **AI gateway reasoning variants** — investigation found 3 defects incl. a translator silently dropping reasoning controls. Proposal only; not my repo (0 commits)  
- **HubSpot email template security scanner \+ publishing pipeline** (Apr–May 2026, SOAI-60/64/69/75) — built the scanner (XSS/dangerous tags/unapproved domains/secrets via TruffleHog), the DOMPurify sanitizer, and the uploader publishing approved modules to dev+prod portals, wired into CI with stale-pipeline guards and Slack notifications. Portal → devops service → PR → CI scan → publish. Enabled marketing/CS to use AI design tools for promos, a new product, and a major partnership launch. Expanded to all tenants the following quarter  
- **Agent SDK comparison** (Apr 2026\) — evaluated candidate frameworks vs hosted alternatives; shaped the framework choice for every agent since  
- Supporting BizOps and Data under the CTO reporting line

### Also in Q2 2026 (found in repos — not previously noted)

- **Motion design system proposal** — four-layer model (principles → tokens → patterns → variants), 5 starter tokens, 5 starter variants, reduced-motion fallbacks; benchmarked against Carbon/Atlassian/Material 3\. This is where the Q1 animation POC landed. Not implemented.  
- **GUILD-13 / GUILD-11 Vite \+ config standardization plan** — audited 5 frontend repos, proposed 2 templates and a 4-phase migration. Not executed.  
- **Eligibility centralization \+ affiliate coverage cap technical design** — 4 initiatives, 8 impacted systems. Design only.

## Q1 2026

- Major Risk Pricing plan, design, architecture, scope — worked with VP to plan for the quarter  
- Onboard two new engineers in team, with weekly check-ins to help onboard  
- Animation POC — kicking off conversation, foundation system design and implementation into our app  
- Project generation tech design — secret project to launch a new partnership  
- Initiating and rallying devs to contribute to the Agents/Skills project, shared as devs  
- New senior dev onboarding  
- Sprint planning and quarter forecasting with VP/manager  
- Release manager for releases 24–32 across up to 10 repos (Nov 2025 – Mar 2026); had been release manager for several releases before this too

### Also in Q1 2026 (found in repos — not previously noted)

- **PART-2461 revoke pricing UPDATE permissions** — 8 db users, 7 tables, 15 users audited; shipped 18 Mar, rolled back 23 Mar, then incremental targeted re-grants through 1 Apr  
- **PCR production observability runbook** — 6 CloudWatch Log Insights queries, 2 dashboards, Sentry triage links, across 12 log groups / 3 Lambdas / 6 Sentry projects  
- **PART-2789 stale price on decision page** — OTel trace-ID correlation across 3 services; also traced HD quotes-nearest 403/405 to a permissions-token/auth mix-up  
- **CI merge lockdown for pricing-critical modules** — 3 modules, elevated approval required  
- **Affiliate "paid first, then N free months" spike** — 3 iterations \+ 11-section repo-by-repo plan  
- **PolicyMe VS Code / Cursor theme** — shipped v1.1.0 as a packaged .vsix, built from the rebrand palette  
- **Design system AI prototyping playground** — in-DS app shell replica with element annotator feeding a Cursor CLI hook. Prototype; review found the claimed Playwright verification didn't exist  
- **Vite migration research** — bundler comparison (Vite vs rspack/rsbuild)

## 2025

### Major Risk Pricing (program)

- Identifying and implementing unit tests for the individual units in our pricing systems, expanded to integration and e2e; alert system for pricing discrepancy comparing policy price shown to user vs calculated within our system; restricting write access that updates pricing columns in the DB to a specific pricing service (RBAC integration) — making sure our systems do not have any payment/pricing related bugs, given how vital that is for an insurance company and for the platform that powers the business and apps for other insurance providers. Involved working with the CTO on re-architecting our microservices so we can have a centralized service for all things pricing.  
- **Price Change Request Endpoints** — centralizes pricing logic by moving orchestration responsibilities into `global-restapi-payments`, which now owns the recalculation and persistence of pricing fields. Catalogues current dependencies, identifies integration pain points, proposes unified API contracts and data models for Term Life, CI and HD products, and defines a rollout strategy that maintains backward compatibility.  
- **Rate Table Diffing / Checksum** — automated system to keep rate table CSVs tamper-proof by making `rate_table_manifest.json` the single source of truth (tracking path, version\_date, size and SHA-256 checksums). A pytest test validates all discovered CSVs against the manifest, requiring any file change to be reflected in the manifest in the same PR, while CI enforces elevated VP/Manager approval for manifest changes.  
- **Centralize and Lockdown** — centralizes and locks down all pricing-related files and codebases with appropriate permission controls, critical for the ANA team's policy settlement checks. Moves shared pricing helpers to a centralized system to prevent untracked changes that could introduce pricing regressions, securing all helpers and dependencies (`libpy-utils`, `libpy-const`, `libpy-pricing`, `restapi-quote`, `restapi-payments`).  
- **Subscription Pricing Snapshot** — delivers on post-mortem action items from pricing inconsistency checks by analyzing how discounted prices are verified and determining the optimal data storage strategy (persist final calculated discount values vs. store the underlying inputs). Creates a pre-payment snapshot of quote details for Life, CI and HD subscriptions, unifying tracking across API and Stripe dashboard payment flows.  
- **Discrepancy Check Alert** — reviews and enables the discrepancy alerting system in Sentry for Major Risk pricing discrepancies; ensures the alert is properly configured, verifies alerts fire as expected, and reroutes notifications to a dedicated channel outside the default Sentry noise.  
- **Rate table ID locking/stamping in the DB (Life, CI)** — implements rate table ID stamping for Life and CI products, aligning them with the existing approach used for HD. When a policy is quoted the system saves the rate table ID used, improving traceability and auditability of how pricing inputs tie to issued quotes.  
- **Webhook Handler Testing** — comprehensive unit and integration test coverage for Stripe webhook handlers across the payments service, validating business rules, input validation, DB writes and failure paths for each handler and shared helper, using realistic Stripe event payloads and shared test infrastructure.  
- **Webhook Scheduled Pricing Verification** — monthly pricing verification loop using Stripe `invoice.created` events to schedule pricing checks for active policy subscriptions. Persists scheduled verification jobs in the PolicyMe DB, runs them via a daily cron/workflow, compares Stripe subscription prices (including discounts and phases) against PolicyMe policy premiums, and publishes structured alerts when mismatches are detected with an auditable history.  
- Designing functional specs; price settlement check risk; webhook handler tests; all the spikes — leading the team through the projects, sprint and codebase

### Mentoring & team

- Onboarding new devs in the team and getting them ramped up. Collaboration and mentoring new devs to work on and release their first major OKR projects, like social sign-on setup and integration across the platform for all tenants, and Apple/Google Pay setup and integration.  
- Team changes, sprint clean-up, team management changes and taking lead  
- Working with QA defining and aligning on test cases for projects

### DevX guild & AI enablement

- As part of our guild project, was part of the clean-code / devx guild that helped integrate and create code standards and the tools to enforce them (ESLint, Prettier, Husky, TypeScript, etc.) and resolve issues that impacted developer experience on our platform. Working on integrating Cursor rules, MCP and more to enable and streamline development workflows in the age of agentic coding.  
- Led several demo/learning sessions during engineering meetings to showcase how to work with LLMs, program with LLMs, etc.

### Social sign-on — my own hands-on work (Oct–Nov 2025\)

- Consolidated user-creation logic in the social auth flow (merge email into placeholder account \+ upsert account record); fixed duplicate accounts created via SSO (PART-2689); SSO language mismatch (PART-2703); per-tenant rollout control incl. turning social sign-on off per deploy (PART-2341); joint-SSO disclaimer tenant customization with EN/FR strings; login endpoint tracing for last\_login\_attempt  
- *Distinct from the mentoring note below — that covers engineers I coached through SSO; this is my own delivery*

### Also in 2025 (found in repos — not previously noted)

- **PART-1568 shared ESLint / Prettier / Husky rollout** (Aug–Sep 2025\) — 4 shareable config bases, ESLint 9 flat config, 6 custom org policy rules (incl. `noDirectPricingState`, Segment tracking, Flagsmith guards), `eslint-disable` ratchet script with per-repo baselines. 7 repos on shared config, 5 with pre-commit hooks. *(This is the concrete output of the DevX guild note above.)*  
- **Rate table integrity \+ quotes pricing test enforcement** (Sep–Nov 2025\) — manifest \+ checksums protecting 91 rate table CSVs (68 life / 14 HD / 9 CI), per-rate-table-version test restructure with generator and coverage-matrix report, 79 pricing test files  
- **PART-2788 duplicate Stripe subscriptions RCA** (Dec 2025\) — TOCTOU race on an unlocked duplicate check; 3 subscription schedules for one policy in 16 seconds; 100 \+ 33 \+ 2 corroborating Sentry events. RCA and fix plan authored.

### Data & analytics

- Working with the Data team for analytics tracking and tracking other important business metrics from user journeys and product funnels

### Role & positioning

- A pivotal engineering lead on the Partnerships team — a special-projects team helping leadership and the business team with strategic projects  
- **Leadership & ownership:** excelled at taking full end-to-end ownership of complex releases, planning and delivering several system design changes while collaborating with cross-functional stakeholders and teammates on projects like Major Risk Pricing and Social Sign-On

## 2024

### Design system, a11y & rebrand

> Started 2024; rebrand launched and survey results measured Q4 2025 — see Part 2 for the split. ⚠️ confirm exact launch date.

- Working with the Design team, designed a framework and set up automated a11y semantic tests according to axe. Spearheaded several architectures/designs around toggling and handling the different UI libraries, UI designs and design quirks. Feature flags, theme provider and a lot of the infrastructure built around it — TypeScript, managing releases and deployment, fixing foundational issues. Helping answer dev inquiries and educating on new processes.  
- Feedback / reviews from design system updates:  
  - Within days of launching, customers were already noticing (see screenshots):  
    - *"Their online system is insanely easy to use\! This company is a breath of fresh air in the insurance world\!"*  
    - In customer research, one participant's trust in PolicyMe jumped from **2/5 pre-rebrand to 4/5 post-rebrand**, and they specifically called out that the new experience made us feel more professional and mature.  
  - Lead designer launched a survey pre- (Q4 2024\) and post-launch (Q4 2025\) across the design / engineering / QA teams; results showed gains across ease of onboarding to the design system, communication and documentation, efficiency and workflow, code maintenance, volume of UI bugs, and overall productivity and satisfaction.  
  - Stats from lead designer survey:  
    - **Quadrupled development velocity:** "ship code faster" sentiment from **2.67 → 4.40 avg**, boosting positive agreement (4–5 stars) from **22% → 85%**  
    - **Eliminated workflow friction:** reduced rework and clarification loops by making specs self-serve; "rarely need clarification" ratings improved **2.94 → 3.80 avg**, dropping negative ratings from **44% → 0%**  
    - **Transformed system adoption:** overhauled documentation and discoverability, driving a **22% → 70%** jump in engineers rating the system "well-documented and easy to reference"  
    - **Boosted code maintainability:** "maintain clean code" metric from **2.33 → 4.15 avg**, with **80%** of engineers now reporting the system is easy to customize and maintain (up from **17%**)  
    - **Solved accessibility bottlenecks:** eradicated the "impossible to maintain" sentiment for accessibility (low ratings **61% → 5%**) and improved average ease-of-maintenance from **2.17 → 3.75**  
    - **Optimized design handoffs:** handoff quality scores **3.28 → 3.85 avg**, completely eliminating reports of insufficient detail (1–2 star ratings **17% → 0%**)  
    - **Ensured sustainability:** long-term system sustainability scores **2.50 → 3.80 avg**, reducing concerns about future maintenance debt by **90%** (low ratings **50% → 5%**)

### Pricing band framework

- Pricing update — creating the new tenantized band framework

### New partner tenant setup (H\&D product PaaS)

- New partnership tenant setup: created the H\&D product PaaS setup and documentation, given this was a new product and we'd not had a new partner offer it except for the initial partner we launched the product with  
- Leading the project (technical/implementation): get whatever we can set up for H\&D plans in the tenant  
- (Project/leadership): get us to a ready-to-deploy-behind-Twingate state for this tenant end-to-end, with whatever's ready today

### Newly dated from git history (were undated)

- **HBM partner integration** (Dec 2023 – Apr 2025\) — Led the development and delivery of a system with 3 non-senior engineers, designing APIs and integrating with the external partner, leading to a successful launch of a new insurance product. The partner provided a critical customer-facing system used in processing claims. Also: HBM testing, HBM API design and leading the team. *142 commits; 22 routes; extended to new tenants \+ automated partner API health check in 2025\.*  
- **Permanent life insurance product** (Feb – Mar 2024\) — Led a team of 3 non-senior engineers in the development of a new life insurance product, integrating with several systems and collaborating with stakeholders, product owners and managers, leading to a successful launch. *Release back-merged across 10+ repos.*  
- **MIB reporting service \+ backlog backfill** (Mar – Jun 2024\) — Built `global-restapi-mib` from scratch: validates underwriter-entered codes against the bureau and reports them, replacing manual submission. Mentored/assisted a junior dev with planning and designing it. Backfill processed 690 policies / 1,769 codes. ⚠️ *The "backlog to zero" claim isn't supported by the logs — see Part 2\.*  
- **BCL (Blue Cross) setup and launch** (Apr – Jul 2024\) — Led the team in launching a successful B2B2C partnership integration: custom feature requests, infrastructure setup, and QA through to go-live. *10 repos.*  
- **Bank-affiliated tenant setup** (Dec 2024 – Mar 2025\) — New partner tenant across 20 repos: Stripe products/coupons, welcome-package document templates, Box folder provisioning, HBM plan-type mappings, tenant fonts/theming. *This appears to be the same work as the "new partnership tenant setup / H\&D product PaaS" note above — H\&D tenant work isn't separable from it in git.*

## 2023

### Payments & Stripe migration

- Architected and built a new payment system and processes, migrating the integration with the payment processor from one provider and building new systems with Stripe, collaborating with various stakeholders in the company (VPs, Finance, CS) and the different processors to ensure a smooth transition and migration of customer data, account processes and infrastructure  
  - Designing functional specs  
  - Architected and implemented API integrations, webhook event orchestration and integration  
  - Designed and managed credit card and customer data migration  
  - Observability and monitoring  
  - Refinement post-deployment  
  - Integration with our CRM platform for the customer service team

### Multi-tenancy & object storage (Q3–Q4 2023\)

- Led and was involved in the reconfiguration of our object storage system (Box) to a secure multi-tenant system, as part of a company-wide initiative to support multi-tenancy in all our systems — enabling us to partner with several reputable brands in the insurance and finance industry  
- This was the initial design for the platform behind our PaaS offering. Impact: enabled the org to launch and offer PaaS, where other insurance providers could use our platform for their B2C offering. *(Long time ago — no hard metrics, but clear org-level impact.)*  
- Platform app team work — partnership: tenantization \+ new tenants; partnership and platform: design system; partnership \+ strategic

### Accounts 2FA (Nov 2023\)

- Built the accounts page slice of the 2FA release — phone number validation for accounts with no number on file, plus theming and translation. ⚠️ *Supporting contribution; the core 2FA work was another engineer's.*

### Employee & affiliate discount (Mar – Apr 2023, first weeks)

- Built the employee/affiliate discount feature end to end in my first weeks at PolicyMe — discount setup, advisor assignment, CRM sync to a dedicated CS rep, front-end copy and selectors. *9 repos.*

## Undated

> ⚠️ Dates to be confirmed — add a year/quarter when you remember it and move the entry up into the right section.

- **CAA Quebec Segment testing** — ⚠️ no 2023 Segment work found in the repos; the only Segment evidence is Nov 2025\. Either this wasn't code-tracked or the memory is attaching to different work.  
- **Interviewing** — part of the interview team; running interviews and take-home tech challenge reviews *(recurring, across years)*  
- **On-call** — on-call rotation and bug fixes *(recurring, across years)*  
- **Quebec engineering planning coverage** — covered Quebec engineering planning when a teammate was on parental leave  
- **Platform app team work** — partnership: tenantization \+ new tenants; partnership and platform: design system; partnership \+ strategic

# Part 2 — AI-Summarized Highlights

> Regenerated from Part 1 plus evidence mined from `working_docs/` and the repos. **Do not hand-edit — this section is overwritten on every regeneration.** Corrections belong in Part 1\.

> One entry per project (not per quarter), ordered newest → oldest by each project's most recent activity, so programs spanning several quarters stay in one place. Each entry carries its own date range.

> Markers: `📌 metric needed` \= real impact with no number yet, worth going to find. `⚠️` \= something to verify, a correction to one of your notes, or work designed but not shipped.

## Index

| When | Project |  |
| :---- | :---- | :---- |
| May 2026 – present | AI & agents platform — architecture, infrastructure and org rollout | ⚠️ |
| Jul – Sep 2026 | Agents platform documentation & developer enablement | ⚠️ |
| May – Sep 2026 | Agent developer platform — CI/CD, prompt promotion, evals and observability | ⚠️ |
| Jun – Sep 2026 | Agent runtime logging & AI gateway — investigations | ⚠️ |
| Jun – Sep 2026 | Developer workspace governance & platform security | ⚠️ |
| Jul – Sep 2026 | MIB code-mapping agent — retrieval-augmented underwriting classification | ⚠️ |
| Aug – Sep 2026 | Post-call follow-up email agent | ⚠️ |
| Sep 2026 (joined an existing repo and standardized it) | n8n workflow platform | ⚠️ |
| May 2026 – present | Cove — internal app platform (founded the design; ongoing technical owner) | ⚠️ |
| May – Jul 2026 | Home-insurance prefill agent | ⚠️ |
| Jun – Sep 2026 | Agent starter template |  |
| Feb 2026 – present | Agentic engineering skills platform — founded it | ⚠️ |
| Aug – Sep 2026 | AI development cost analysis | ⚠️ |
| Sep 2026 | Enabling QA and designers to ship frontend code (SOAI-283) | ⚠️ |
| May – Aug 2026 | SonarQube remediation agent — first production platform agent |  |
| Apr – May 2026 (expanded to all tenants the following quarter) | Email template security scanner & HubSpot publishing pipeline |  |
| Apr – May 2026 | Custom agent framework design & SDK evaluation — the platform's precursor | ⚠️ |
| Sep 2025 – May 2026 | Major Risk Pricing — centralized pricing funnel & price change requests |  |
| Apr 2026 | Motion design system proposal | ⚠️ |
| Sep 2025 – Apr 2026 | Pricing lockdown — database permissions, rate-table integrity & CI gates | ⚠️ |
| Jan – Apr 2026 | Frontend build modernization spike — Vite migration (GUILD-11 / GUILD-13) | ⚠️ |
| Mar – Apr 2026 | Pricing design work not yet built | ⚠️ |
| Nov 2025 – Mar 2026 (and earlier) | Release management |  |
| Mar 2026 | Pricing observability & production monitoring |  |
| Dec 2025 – Feb 2026 | Production incident investigations — stale pricing & duplicate subscriptions | ⚠️ |
| Jan 2026 | PolicyMe VS Code / Cursor editor theme |  |
| Jan 2026 | Design system AI prototyping playground | ⚠️ |
| Oct 2025 – Apr 2026 | Social sign-on — hands-on delivery | ⚠️ |
| Jun 2024 – Sep 2025 (rebrand measured Q4 2024 → Q4 2025; library still releasing 2026\) | Design system, accessibility & multi-tenant theming |  |
| Aug – Sep 2025 | Shared ESLint / Prettier / TypeScript tooling rollout (PART-1568, DevX guild) | ⚠️ |
| — | Segment analytics | ⚠️ |
| Apr 2024 – Mar 2025 | Partner & tenant onboarding — BCL (Blue Cross) and a bank-affiliated tenant |  |
| Dec 2023 – Apr 2025 | HBM — external claims partner integration |  |
| Nov – Dec 2024 | Pricing band framework (tenantized) |  |
| Mar – Jun 2024 | MIB reporting service & backlog clearance | ⚠️ |
| Feb – Mar 2024 | Permanent life insurance launch |  |
| Nov 2023 (Q4) | Multi-tenant object storage — the PaaS foundation |  |
| Nov 2023 | Two-factor authentication on accounts | ⚠️ |
| Mar – Oct 2023 | Payment processor migration to Stripe |  |
| Mar – Apr 2023 (first weeks at PolicyMe) | Employee & affiliate discount |  |

## Entries

### AI & agents platform — architecture, infrastructure and org rollout

**When:** May 2026 – present · **Role:** Designed and implemented; authored the org-wide rollout plan · **Team:** Special AI Projects (SOAI), reporting to the CTO. One platform doc names you **"Platform Lead, PolicyMe Agents."**

**What.** The foundation everything else in this section runs on. Authored a **7-milestone rollout plan** taking the platform from proof-of-concept to multi-team production (module repo → shared Python library → scaffold template → first production agent → hardening → second-team onboarding → maturity), then built the shared infrastructure module library: **12 OpenTofu module families** covering agent runtimes, gateways, invokers, memory, network catalogue, tools, CI, and managed Postgres — released under **21 module-scoped semantic version tags**.

**Why.** The initial POC infrastructure was ad hoc and couldn't support a fleet of agents owned by different teams. Without versioned, reusable, CI-gated modules, every new agent re-solves networking, secrets, deployment and observability from scratch — and no team outside SOAI can ship one.

**Decisions worth recalling.** A federated model, one repo per agent. Module-scoped semver with path-based CI tagging and a **90-day N-1 support window**. tflint as a day-one gate. On-demand environments named `od-<ticket>-<sha>` with a **72-hour auto-destroy TTL**. Environment progression on-demand → test → dev → prod with manual prod approval, smoke tests and rollback readiness. Per-agent database isolation on PG17 replacing a legacy PG16 monolith that carried roughly **30 shared Secrets Manager secrets**.

**Impact.** 12 module families, 21 released versions, **33 commits as sole author**. Two catches worth remembering: you caught a **critical AWS provider 6.48.0 refresh panic on gateway targets before it reached production**, and fixed a live AgentCore default-versus-named-endpoint 500 error.

`⚠️ Milestones 5 (operational readiness) and 6 (second-team onboarding) aren't evidenced — no record that a second team onboarded. Milestone 6 was explicitly designed to measure friction (time to first successful deploy, blocker categories, doc gaps); if it ran, that data is the adoption metric this whole section lacks.`

---

### Agents platform documentation & developer enablement

**When:** Jul – Sep 2026 · **Role:** Audited, designed and drafted · ⚠️ **drafted, not published** — "nothing here is published until reviewed"

**What.** A triangulated audit of the agents platform's documentation against three independent evidence streams: **4 colleague transcripts (\~29 threads)** plus written feedback, a full content audit of the existing runbook folder, and diff-level audits of the code and PRs. Then drafted **all 23 planned runbook pages**.

**Why.** The platform only scales if other engineers can use it without you. This is the "last-mile adoption" work your 2026 goals name explicitly — and it's the most direct answer to the "change agent who lands adoption" growth area from your review.

**Findings worth recalling.** The docs were deep but *wrongly shaped*: no orientation layer, no responsibilities split, no archetype taxonomy, no operational runbook, and **zero coverage of four subsystems people asked about repeatedly** — gateway auth, agent databases, RAG/embeddings, and the local/workspace environment. Every recurring question mapped to **11 themes**. Drift was measurable: one guide omitted the CI module its sibling documented, and the flagship agent's READMEs **contradicted its own code in 9 places**.

**Impact.** An additive-only remediation plan — 7 new child pages, targeted sections for each of 6 existing pages, 4 process changes, a P0/P1/P2 roadmap, and a traceability matrix so every recommendation is defensible. **23 pages drafted.**

**Also built for enablement.** A self-contained Q\&A visual explainer covering **16 questions across 4 themes**, deep-linkable per question, sized for a 15–20 minute meeting slot — with every figure sourced from code or docs rather than illustrative. Alongside a running series of explainer artifacts aimed at leadership and the wider team: a leadership-facing overview mapping the SonarQube agent onto the developer workspace platform, vector-search slides explaining how the MIB agent actually retrieves, an underwriting-workbench deck, and the visual-explainer and diagram skills themselves that let everyone else produce these.

---

### Agent developer platform — CI/CD, prompt promotion, evals and observability

**When:** May – Sep 2026 · **Role:** Designed and built; some strands shipped for the first agent, generalization pending

**What.** The connective tissue that makes agents shippable, testable and debuggable by someone other than their author.

**CI/CD — the decision to remember.** Found the shared CI role had grown to **9 inline policies with org-wide trust and no per-stack isolation** — privileged AWS policy spread across an external CI plane. Decision: **CircleCI becomes orchestrator, AWS CodeBuild becomes executor.** Only tests and Terraform lint stay on CircleCI (no AWS credentials); bootstrap, drift, plan, image build/push and runtime deploy move to CodeBuild under two scoped roles, leaving CircleCI a thin trigger role that uploads source to S3 and calls StartBuild. Source delivery via S3 override rather than a GitHub connection, to avoid extra account setup. Success criterion: **trigger role policy under 2KB per agent.** Deploy model: merge to develop → dev; merge to master → prod green, promoted to blue after checks, with **two independent PR gates** (a drift gate that blocks merge, and plan review).

**Prompt management and promotion — shipped for the first agent.** A governed prompt-release pipeline: **45 files, \+4,698 lines** in one commit, adding version pins, a release coordinator, an eval runner and its stack. The release gate pins a dataset version and 3 prompts, and requires **4 structural invariants at 100%** plus **zero regression tolerance** on mean recall against baseline. Design constraints worth recalling: no CI in the release path, state in S3 coordinated by Lambda rather than DynamoDB, evaluation must not disturb live prompt versions, and approvers review diffs and results in a portal with no production or repository access.

**Evals.** A six-category evaluation taxonomy from offline CI-safe checks through to online production monitoring, plus a shipped golden-eval harness — evaluators, suites, a release runner and gate checks.

**Observability.** Rolled Langfuse tracing into the agent template and the flagship agent (phases 1–2 implemented), and root-caused why agents reported **\$0 spend and 0 input tokens**: the streaming code path returned 0 tokens where the non-streaming path correctly returned 21\. An A/B on the same host proved the OpenAI-compatible surface reports prompt tokens correctly while the Anthropic surface returns 0\. Fix: swap the model client to the gateway's OpenAI-compatible surface — same Claude models, correct cost reporting.

`⚠️ Open: the general prompt-promotion module (shipped for agent #1, not yet generalized); eval categories E and F explicitly not implemented; Langfuse phases 3–4 deferred; CodeBuild delegation is at pilot stage across two repos, not org-wide.` `⚠️ Verify the Langfuse token-cost attribution — the investigation document credits an AI agent as author, with you driving and owning the fix.` `⚠️ Do not claim the AI gateway service, the Langfuse Terraform module, or the shared CI library — you have 0 commits in the first two and only unrelated commits in the third.`

---

### Agent runtime logging & AI gateway — investigations

**When:** Jun – Sep 2026 · ⚠️ **investigations with decisions; neither implemented**

**Runtime logging.** Found that whitelist logging config with `propagate=False` silently drops INFO from bootstrap and session modules; that logging is configured *after* runtime preparation, so bootstrap and secret-hydration failures never reach CloudWatch at all; and that HTTP middleware logs only after the handler with no `try/finally`, so an exception or a 422 skips the log line entirely. The insight worth keeping: **"the agent never saw request X" usually means "request X crashed before the log line ran."** Also documented a wrong-log-group trap where Terraform provisions one path but real invoke logs land in another. Decision: root JSON logging configured first, context variables carrying application, session and request IDs into every line, `try/finally` middleware so a terminal log always emits, and redacted response summaries so no PHI reaches logs. Explicitly rejected structlog/loguru (dependency and template drift), Lambda Powertools (wrong runtime) and OTel log export (tracing already covered).

**AI gateway reasoning variants.** Audited the gateway — *someone else's service; you have no commits in it* — and found 3 concrete defects with file-and-line evidence: reasoning effort accepting only three values; every Claude model receiving a fixed reasoning budget regardless of adaptive-thinking support; and a translator returning before merging model request fields, **silently dropping reasoning controls entirely**. Proposed a model-family classifier with a 3-phase rollout.

---

### Developer workspace governance & platform security

**When:** Jun – Sep 2026 · **Role:** Sole author

**What.** Access control and security for the cloud development environment the org's engineers work in: Terraform build-time template access control driven by a YAML policy mapping groups to permitted templates with an admin bypass, IRSA and egress policy rollout for several team templates, plus user onboarding and role structure.

**Why.** Developer workspaces with unrestricted template access and egress are a real security surface — more so once agents run inside them.

**Findings worth recalling.**

- **Platform-wide security gap:** the network policy's egress-deny-by-domain rule appears in the Kubernetes API but **never compiles to kernel-level deny maps** in the deployed CNI version — a control everyone believed was enforcing was not. Proved with **6 curl tests, all returning HTTP 200/301/302 where a deny was expected**, and established it wasn't specific to one template. `⚠️ Unresolved — no fix shipped. This is a live finding.`  
- **Workspace disconnect forensics:** tracked 2 users across \~20 builds with zero IP collisions and zero stuck pods over 7 days, isolating the root cause to a **fixed 30GiB volume against 33 git clones** — confirmed as disk exhaustion on a specific build.  
- **Dotfiles conflict:** platform start scripts append into git-symlinked shell config on every workspace start, dirtying developer-managed files — a same-file-two-writers problem. Decision: platform writes a drop-in config file and developers source it once, with a cleaner image-level fix later.

**Sep 2026 on-call takeover (SOAI-284).** Picked up a live multi-day workspace-disconnect investigation while its owner was on vacation — mining runbooks, running kubectl diagnostics, tracing OIDC and editor-button session expiry, comparing per-user workspace specs, preparing the enrolled-users audit for a network-block rollout, and reviewing an instance-sizing PR for OOM. Wrote it up as a published-style explainer rather than leaving it in a ticket. A good example of taking over someone else's context cold and leaving it better documented than you found it.

**Impact.** Audited **69 enrolled users** (65 active, 4 dormant, 4 owners, **0 with an AI seat enabled**) across **11 templates**. Layer 1 of access control implemented.

---

### MIB code-mapping agent — retrieval-augmented underwriting classification

**When:** Jul – Sep 2026 · **Role:** Designed, implemented and benchmarked (primary author, 31 commits; two other engineers contributed on separate tickets)

**What.** A RAG agent that maps free-text underwriting disclosures to six-character industry data-bureau codes, serving the underwriting workbench. It ingests the full **51,624-row** codebook into a pgvector store, retrieves candidate codes per disclosure, constrains the model to choose only from retrieved candidates, then applies a deterministic post-check.

**Why.** Code assignment was manual and inconsistent, and it gates underwriting throughput. Constraining generation to retrieved candidates is what makes the output auditable rather than a hallucination risk — the thing that matters in a regulated classification task.

**How.** AgentCore ARM runtime, fastembed/ONNX `bge-small-en-v1.5` (384-dimension) embeddings, pgvector with HNSW indexing on the shared AI Postgres, Terraform-provisioned via the platform's own database modules, CircleCI → CodeBuild, Langfuse-hosted prompts, Sentry.

**Impact — engineering results (solid).**

- Ingest performance went from **\~4 rows/s and timing out** to **\~26 rows/s**, bringing a full 51k-row run to \~40 minutes inside the 60-minute CI limit  
- Embedding bake-off: chosen model hit **recall@1, recall@5 and MRR of 1.0** at **\~7.8ms p50**, in a **249MB** image versus 2.8GB for the fat alternative  
- **Safety rails held at 100%** across both evaluation runs

**Impact — accuracy. State this carefully; there are two different evaluations and they say different things.**

- **Small sample (n=11), the code-family fix:** exact full-code accuracy **18.2% → 72.7%**, family recall **63.6% → 100%**, modifier **50% → 100%**. The analysis document itself flags this as not statistically locked.  
- **Large sample (43 real production applications, 95 expected codes), Sept 2026:** applications fully correct **28% → 30%**, codes reproduced **32% → 35%**, the **deterministic height/weight path 86% → 90%**, the search path **16% → 19%**. **You yourself labelled the \+3 codes as within run-to-run noise.** A model comparison (35/95 versus 33/95) landed inside the same noise band, and you concluded nothing justified a switch on accuracy alone. A miss ledger catalogues 65 misses across 123 disclosures.

**Delivery work beyond accuracy.** Raised the disclosure input limit, wired Sentry in following the patterns established on the other platform agents, and migrated hardcoded prompts into Langfuse so prompt changes become reviewable and auditable rather than code deploys (shipped Aug 2026). Separately audited and confirmed the cross-account production invoke path — production apps in the main AWS account can reach the agent runtime in the AI account — closing out the prod wiring.

`⚠️ The honest headline is the second number, not the first. Quoting 18.2% → 72.7% without the n=11 caveat is the single biggest misquote risk in this whole document — and the larger eval shows the real problem is the search path at 19%, with the deterministic path already at 90%. The intellectual honesty of calling your own improvement noise is itself the stronger story, especially against the "complex problem solving" strength in your review.`

---

### Post-call follow-up email agent

**When:** Aug – Sep 2026 · **Role:** Sole implementer across four repositories; led the security review response

**What.** An end-to-end pipeline drafting CS follow-up emails automatically after customer calls: call recording lands in S3 → a PII-redaction Lambda strips sensitive data → EventBridge → a follow-up Lambda → a JWT-authenticated n8n webhook → an LLM summarizer → a switch routing by **6 call types** → a per-type drafting agent → a HubSpot email task and note waiting for the advisor to review and send.

**Why, in your own framing.** "Advisor follow-up after calls is repetitive and variable… the biggest struggle advisors have right now is devoting time to a well-drafted post-call email while balancing the large pipeline of deals." The one-pager is a **decision memo** asking to approve a phase-1 production rollout for one team, with n8n named as deliberate interim architecture and a stated migration path to an internal service — worth recalling as an example of proposing a reversible first step rather than the end-state build.

**How.** n8n managed as code, Langfuse-hosted prompts (**8 of them**), Lambda \+ S3 \+ EventBridge, a dedicated PII gateway, HubSpot, HS256 JWT webhook auth. Redaction sits first in the chain by design — transcripts carry PII, so nothing unredacted reaches a model.

**Impact.** End-to-end verification: **6 runs, 0 pipeline failures, 6 HubSpot tasks created, all 5 routing agents exercised**, across **11 demo scenarios**. Security review produced **5 findings, all triaged to verdicts**. Stakeholder reaction at the demo: *"Looks great by the way, we were just saying, wow."*

`📌 metric needed: production call volume and advisor time saved per email. The business case in your own memo rests on that second number and it hasn't been measured.` `⚠️ Shipped to dev; multi-tenant expansion (CAA, BCL) planned, not built.`

---

### n8n workflow platform

**When:** Sep 2026 (joined an existing repo and standardized it) · **Role:** Wrote the developer guide and local development loop; **14 commits in a shared repo** alongside two other heavier contributors

**What.** Turned n8n into a governed, GitOps-managed automation platform rather than a UI where people click things together. **17 workflows across 6 team projects** (growth, IT ops, CS, accounts & automation, people, infrastructure) and **3 environments**, with workflows defined in version control as the source of truth.

**Why.** Workflows built in a UI have no review, no promotion path, and no way to tell what's running in which environment. Non-engineering teams were going to keep building automations regardless — the question was whether they'd be reviewable.

**How — the promotion pipeline.** A PR merged to develop triggers CI to call the dev instance's source-control pull endpoint; merging to master does the same against production. Workflow IDs must match filenames and are never changed after first deploy. Credentials are committed as **stubs only**, with values set per environment in the UI.

**The design decision worth recalling — two development streams.** Stream A is standalone n8n (cron, form or webhook triggered): no Lambda repo, no Terraform, just a config PR — for internal ops, knowledge-base and reporting automations. Stream B consumes redacted transcripts: S3 manifest → EventBridge → a new Lambda repo → n8n, requiring a Terraform PR to register the Lambda on the EventBridge rule. Giving teams an explicit cheap path and an explicit heavy path is what stops every automation becoming an infrastructure project.

**Impact.** A **23KB developer guide**, a local Docker development loop so workflows can be reviewed on canvas before opening a PR, and **4 architecture diagrams** (two development streams, iteration loop, platform data flow, promotion pipeline).

`📌 metric needed: workflow execution volume, or how many automations non-engineering teams shipped without engineering time.` `⚠️ The guide never mentions AgentCore, so there's no written criteria for when to build an agent versus an n8n workflow — likely worth writing down, since you're now the person who knows.`

---

### Cove — internal app platform (founded the design; ongoing technical owner)

**When:** May 2026 – present · **Role:** **Ideation, system planning, architecture and the first POC/MVP.** Day-to-day implementation has since moved to another engineer; you remain the technical decision-maker, reviewing architecture changes and PRs.

**What.** Think Claude Artifacts, but internal, considerably more powerful, and under the org's own control: a remote MCP server and service that lets any employee build and publish a real internal app through an AI agent — with a capability and role-based access model deciding who can build what, reach which data, and publish to whom. You did the ideation and naming, the system planning, the architecture (an architecture document plus 6 companions covering auth, personas and access, grants and admin, app validation, draft/published lifecycle, KV and app data, environments and abuse), the MVP design options, and the first working POC.

**Why.** Internal tooling requests queued behind engineering indefinitely, and the alternative — people building shadow tools on external platforms — puts company data somewhere you can't govern. Cove is the "let people build their own, safely, here" answer, which is why the access-control model is the architecture rather than a feature of it.

**How.** ECS Fargate on ARM64, a Postgres app registry, S3 static bundles, Okta OIDC via oauth2-proxy, MCP tools, and a connector registry. Phase 0 authentication is live.

**Ongoing technical ownership — the review work is substantive.** You performed an independent line-by-line review of the implementing PR (**116 commits, 73 files, \+14,561/−695, \~5,000 lines of it new tests**; connector registry grown 6 → 18), structured in three parts: a **design divergence register** recording where the implementation departed from your architecture — explicitly framed as *"divergence is not a defect… listed so the call is yours and conscious, not so they get reverted"* — then findings by severity, then what was notably good. You verified every HIGH finding in source yourself rather than trusting a scan, landing on **3 verified HIGH issues** (a missed guard, a missed argument, a hardcoded default) plus structural gaps predating the PR (migrations, CI, a missing CSP). Your bottom line: *"Nothing here argues against merging the direction. Three things argue against rolling it out to users as-is."* Review was conducted read-only from a local worktree with no GitHub state modified. A second PR review is in progress.

**Why this entry matters for recall.** The commit count (2 of 119\) understates this badly — you originated the platform and still own its technical direction. The reviewing-without-owning-implementation pattern is a genuine senior-engineering story: architecture, delegation, and a review that separates "different from my design" from "wrong."

`⚠️ CI never fired on the reviewed PR — which is exactly the kind of thing an independent review catches.` `📌 metric needed: apps built and published on Cove, and by how many distinct employees. That's the number that proves the thesis.`

---

### Home-insurance prefill agent

**When:** May – Jul 2026 · **Role:** ⚠️ **Commit count badly understates you here — 2 commits, but one is a 89-file, \+4,502/−739 PR.** Another engineer created the agent; you replaced its core implementation and built everything around it.

**What.** An agent that takes a Canadian property address, searches listing pages, and returns structured JSON prefill fields for a home insurance application — invoked by the home service per tenant. Your contribution: a **Strands-based structured-output rewrite that replaced the original raw-API implementation entirely**, the Langfuse tracing and ground-truth eval suite with structural scorers and a local experiment runner, and the CodeBuild CI delegation — plus the CI setup documentation and rollout runbook.

**Why.** Manual data entry on home applications is friction at the top of the funnel. The rewrite mattered because the original implementation had no structured-output guarantees, no tracing and no evaluation — it worked, but you couldn't tell when it stopped working.

**How.** FastAPI on an AgentCore custom runtime, external search, Claude via the AI gateway, a Bedrock Guardrail screening for prompt injection, Langfuse, CircleCI \+ CodeBuild.

`📌 metric needed: prefill accuracy, usage, or fields-auto-filled per application. None exist.` `⚠️ CI auto-deploys to dev and prod exist, but the rollout doc is a runbook with unchecked follow-ups — it does not confirm production was reached. Verify before claiming it's live.`

---

### Agent starter template

**When:** Jun – Sep 2026 · **Role:** Sole author

**What.** The scaffold every new agent clones: a FastAPI \+ Strands runtime, a full OpenTofu AgentCore stack, CI wired for tests, Terraform validate/drift/plan, image build and runtime deploy, architecture diagrams, and a prompt-release scaffold. Ships **5 Strands guardrail hooks** out of the box — total tool-call limits, model-step limits, forbidden-tool blocking, tool-result truncation, and gateway error logging.

**Why.** This is what turns "we built an agent" into "anyone here can build an agent." The guardrail hooks shipping *by default* is the important design choice — safety limits nobody has to remember to add.

---

### Agentic engineering skills platform — founded it

**When:** Feb 2026 – present · **Role:** **Founded the repository and seeded it**, then drove the install-model migration

**What.** Started the org's shared agentic-engineering repository in February 2026 by migrating your own local toolkit into it, and grew it into the team's common ground for AI-assisted development. Later drove its migration from all-or-nothing clone-and-copy to selective per-skill installation, adding a Makefile, CI linting and security scanning, and a config-sync skill.

**Why.** Everyone was building private AI workflows that died on their own laptop. Putting one repo in the middle turned individual tricks into shared practice — and the reason it worked is that you seeded it with working tools rather than an empty repo and a convention document.

**Impact — the adoption is the story.**

- Grew from your initial toolkit to **32 skills, 153 commits and 8+ contributors**  
- **You are now third by commit count, behind two colleagues** with 38 and 32 commits. For a repo you founded, being out-contributed is the success signal: the practice outgrew its originator  
- Skills the team built on top changed real processes — release management (deploy bumps, backmerge checks, release PR automation), knowledge sharing (visual explainers and plans), and large migration work including the life web app module migration and splitting the H\&D web app out of it  
- Migration PR merged September 2026

**Findings that drove the migration.** Editor-prefixed naming breaking skill identity (including a typo'd prefix), stub frontmatter meaning skills were never discovered, no invocation defaults causing uncontrolled auto-invocation and context burn, config with raw placeholders and a nested-JSON bug, obsolete commands, and no CI at all.

**Decisions worth recalling.** CI on CircleCI rather than GitHub Actions; static-only security scanning; editor rules moved to a team dashboard and deleted from the repo; curated/experimental tiers **deferred — "not worth the complexity at 25 skills; reconsider at 40+"**, a good instance of declining complexity you don't yet need. The sharpest one is the migration approach: install only a bootstrap skill, inventory what each person already has, confirm per row, then replace — **explicitly never install-everything**, because a catalogue dump would push skills onto people who never had them.

`⚠️ The Python coding skills set is drafted but not shipped.`

---

### AI development cost analysis

**When:** Aug – Sep 2026 · **Role:** Analysis

**What.** Reverse-engineered the undocumented rate card for the team's AI coding tool via non-negative least-squares regression (R² 0.90–1.0 — no published rate card exists), then modelled spend under different model-mix scenarios.

**Impact.** 30-day spend **\$528.53**, steady-state run-rate **\$548–\$623/month**, with an identified **21% (\$44.87/month) saving** from a single model swap; scenarios modelled from −64% to \+114%.

`⚠️ Important correction: despite the filename, this covers a single user — you — not the team. 1 distinct email, 509 events. Present the method as reusable and the figure as a unit economic, never as team-wide savings.`

---

### Enabling QA and designers to ship frontend code (SOAI-283)

**When:** Sep 2026 · **Role:** Scoped and planned, following CTO direction · ⚠️ **planned — no implementation yet**

**What.** Research and a Phase-1 proof-of-concept runbook for letting **17 designers and 6 QA engineers (23 people)** contribute frontend UI code directly. Reframed the problem from "where is the blast radius lowest" to "where is the UI/business-logic boundary actually machine-enforced," anchoring on the custom ESLint boundary rules already in place.

**Why.** Design and QA changes queued behind engineering for what were often presentational edits. If the boundary between presentation and logic is enforced by tooling rather than convention, non-engineers can safely contribute inside it.

**Impact (surface analysis).** **94%** of life web app component files (213/226) and **99%** of home-auto (152/153) are purely presentational, vs **86%** for the portal and **42%** for accounts — excluded on that basis. Target QA surfaces: **35 component tests and 58 a11y tests**, Percy-snapshotted across breakpoints and themes. A v3 pass re-audited all 6 web apps after you caught a missing repo.

---

### SonarQube remediation agent — first production platform agent

**When:** May – Aug 2026 · **Role:** Designed and implemented solo

**What.** An autonomous agent serving the whole engineering org: a scheduler polls SonarQube for open issues, invokes an agent runtime per issue, the agent reads code through gateway MCP tools and opens or updates GitHub fix PRs, with memory-backed routing deciding whether an issue is auto-fixed or escalated for human review.

**Why.** Technical debt accumulated faster than anyone had time to pay down. It was also the deliberate proving ground for the platform's module, CI and deployment patterns — the first agent through the pipeline is how those patterns got hardened.

**How.** FastAPI \+ Strands on Bedrock AgentCore, a Lambda scheduler, AgentCore Memory, MCP file tools, Sentry, CircleCI with drift-gated blue/green deploys.

**Impact.** **216 commits as sole author** — the largest single body of code in the platform work, at a peak cadence of 89 commits in one month and 125 the next.

`📌 metric needed: issues fixed, PRs opened, PRs merged. Nothing was recorded — and for this agent that number IS the value proposition. If one number gets reconstructed from this whole document, make it this one.`

---

### Email template security scanner & HubSpot publishing pipeline

**When:** Apr – May 2026 (expanded to all tenants the following quarter) · **Role:** Built the scanner and the uploader end to end · **Tickets:** SOAI-60, 64, 69, 75

**What.** The end-to-end system that made it safe for marketing and customer ops to generate email templates with AI tools. Three pieces: a **security scanner** that detects XSS vectors, dangerous tags and attributes, unapproved domains, dangerous protocols, malformed JSON and base64 blobs across both HTML templates and module JSON; a **sanitizer** that strips unsafe content while preserving the template's appearance; and a **deep secret scanner** wrapping TruffleHog to catch embedded API keys and credentials. Then the **publishing pipeline** around them: an uploader CLI that publishes approved modules to dev and prod portals via the Source Code API, wired into CI with stale-pipeline guards and Slack notifications on validation and upload outcomes.

**The SDLC it enabled.** Build or edit a module in the design tool → select it in the internal portal → a backend service fetches the source and opens a PR → CI scans the content → if checks pass, the uploader publishes to the target environment. Any security issue blocks publication.

**Why — this is an enablement story, not a gatekeeping one.** Marketing and customer ops wanted to use AI design tools to build and revamp email templates, and AI-generated HTML going straight into customer-facing email is a genuine security surface. The scanner is the control that made it possible to say yes. Without it the answer stays no, and those teams keep waiting on engineering for every template.

**Impact.** Unblocked non-engineering teams to ship their own email templates with AI tooling — feeding promotional campaigns, a new product launch, and the **Wealthsimple** partnership launch, one of the most impactful of the year. The capability was later **expanded to support every tenant on the platform** in the quarter after its initial launch.

`📌 metric needed: templates published through the pipeline, security issues caught before publication, and turnaround time before vs after. The "issues caught" number is the one that justifies the scanner's existence.`

---

### Custom agent framework design & SDK evaluation — the platform's precursor

**When:** Apr – May 2026 · **Role:** Designed and evaluated

**What.** Before the platform existed, ran the design work that determined its shape: compared candidate agent frameworks against hosted alternatives for PolicyMe's constraints, and worked through the runtime question (serverless versus container), the human approval workflow, and a phased roadmap. Concluded that two frameworks were strongest — one lowest-cost, one of the managed SDKs most expensive — and that conclusion shaped every agent built since.

**Why.** This is the decision that's easy to forget because nothing shipped from it directly. Everything in the agents platform inherits from it: choosing the runtime and framework wrongly here would have been expensive to unwind after three production agents.

`⚠️ Ordering only — the comparison records relative cost, not dollar figures.`

---

### Major Risk Pricing — centralized pricing funnel & price change requests

**When:** Sep 2025 – May 2026 · **Role:** Designed, implemented, and led the team through it; wrote the program summary presented to engineering managers · **Team:** Platform & Partnerships

**What.** Re-architected how pricing changes happen across the platform. Every mutation to a pricing column now flows through a single "pricing funnel" in the payments service, behind `PUT/POST /api/global-payments/v1/pricing/{product}/policies/{policy_id}[/changes]`, backed by a new product-partitioned pricing engine (Life, CI, H\&D) with a dedicated handler per change type — underwriting decision, coverage/term change, birth date correction, premium class, discount, policy conversion, underwriter update, H\&D renewals and scheduled changes. Five caller services were migrated off direct database writes.

**Why.** Pricing was written from many services with no single source of truth, so an incorrect premium could persist to the database, to Stripe, and to every downstream consumer. For an insurance platform that also powers other insurers' products, that's direct revenue and audit risk. This was the flagship "Major Risk" program for the year.

**How.** Feature-flagged rollout (`PM_ENABLE_PRICING_FUNNEL`, `PM_ENABLE_PRICE_CHANGE_REQUEST_ENDPOINTS`) with payload splitting so pricing and non-pricing fields could migrate independently; repository/engine/handler layering; a dedicated `pricing_dbuser` database role; per-repo migration plans and a PR review checklist so other engineers could execute the migration safely. Worked with the CTO on the microservice re-architecture that made a centralized pricing service possible, and with the VP on quarterly scoping.

**Impact.**

- **\~468 commits and \~39,000 insertions across 10 repositories** over the program  
- Pricing engine: **48 modules, 28 change handlers, \~6,000 lines**  
- **299 tests** added for the engine alone — 113 unit, 164 integration, plus 22 role/permission smoke and pricing tests  
- Shipped to production from PART Release 44; price-change-request endpoints live in prod as of March 2026  
- Ran **releases 24–32** across up to 10 repos during the rollout

`📌 metric needed: incidents prevented, dollars at risk, or pricing-defect rate before/after. None exist in the docs — this is the single biggest gap in an otherwise very well-evidenced program, and the number most worth reconstructing.`

---

### Motion design system proposal

**When:** Apr 2026 · **Role:** Authored proposal · ⚠️ **proposed — not implemented** (this is the "animation POC" thread from Q1 2026\)

**What.** A four-layer motion model — principles → motion tokens → named motion patterns → component/page variants — with 5 starter token properties (duration, easing, pattern family, distance, reduced-motion behaviour) and 5 starter variants (fade, inline slide, overlay enter, collapse/expand, page crossfade/forward). Semantic props over raw millisecond values, an explicit design-vs-engineering ownership split, and `prefers-reduced-motion` fallbacks throughout.

**Why.** Animation was being added ad hoc per surface, with no shared vocabulary between design and engineering and no accessibility story. Benchmarked against Carbon, Atlassian and Material 3\.

---

### Pricing lockdown — database permissions, rate-table integrity & CI gates

**When:** Sep 2025 – Apr 2026 · **Role:** Designed the epic breakdown, implemented, reviewed

**What.** Enforced the pricing funnel at every layer below the application. Three strands: (1) revoked table-wide UPDATE permissions per database user and re-granted only non-pricing columns, downgrading Stripe and payment-schedule tables to SELECT; (2) made rate-table CSVs tamper-evident via a `rate_table_manifest.json` single source of truth with SHA-256 checksums plus pytest integrity tests, and restructured pricing tests into per-rate-table-version directories with a generator and coverage-matrix report; (3) added CI rules requiring elevated VP/Manager approval to change pricing-critical modules.

**Why.** Application-layer enforcement alone can be bypassed. Making the database refuse the write, and CI refuse the merge, is what actually makes pricing regressions impossible rather than merely discouraged.

**Impact.**

- **8 database users** had UPDATE revoked across **7 policy/renewal tables**; **15 users audited**, surfacing **7 more** than the original scope anticipated  
- Review caught a column-rename bug that "would have been a runtime failure"  
- Manifest now protects **91 rate-table CSVs** (68 life, 14 H\&D, 9 CI), with **79 pricing test files** across the three quotes services  
- CI merge lockdown covers **3 pricing-critical modules**  
- The `noDirectPricingState` ESLint rule extends the same lockdown to the frontend

`⚠️ Honest note: the permission revoke was shipped and then rolled back after five days, followed by incremental targeted re-grants over the next two weeks. Worth recalling as a story about staged enforcement and blast radius — the rollback is the interesting part, not a failure to hide.`

---

### Frontend build modernization spike — Vite migration (GUILD-11 / GUILD-13)

**When:** Jan – Apr 2026 · **Role:** Researched, audited and planned · ⚠️ **design/plan — not executed**

**What.** Audited **5 frontend repos** for build, lint, format and TypeScript configuration drift, then proposed two standard templates (`pm-webapp-template-vite`, `pm-library-template`) and a 4-phase migration path: template spike → pilot app → second app → library track.

**Why.** Two of the main web apps were still on **webpack 4 with dual client/server SSR bundles** while a newer app ran Vite \+ React 19 \+ TS project references — so build tooling knowledge didn't transfer between repos and upgrades stalled.

**Key findings worth recalling.** Only the home-auto app is on the modern stack; life and accounts remain webpack 4; the design system carried duplicate legacy `.eslintrc.json`/`.prettierrc` alongside its flat config (active drift risk); the home-auto app had no Prettier config or format scripts at all. Full config comparison matrices were produced for all 5 repos.

**Impact.** `📌 metric needed: no bundle-size or build-time numbers were captured — if you revive this, measure the baseline first, since that's the number that would sell it.`

---

### Pricing design work not yet built

**When:** Mar – Apr 2026 · ⚠️ **designs and spikes — not implemented**

- **Eligibility centralization \+ affiliate coverage cap** — a technical design covering 4 initiatives across 8 impacted systems  
- **Affiliate "paid first, then N free months" payment plan** — 3 spike iterations plus an 11-section repo-by-repo plan, covering Stripe subscription-schedule phases, quote breakdown changes, and prohibiting joint discounts  
- **Scheduled pricing verification** — the monthly Stripe `invoice.created`\-driven verification loop from your notes exists in the payments service with **55 tests**, but a later commit removed the package implementation while the code remains on disk. `📌 confirm whether this shipped, was reverted, or is dormant.`

---

### Release management

**When:** Nov 2025 – Mar 2026 (and earlier) · **Role:** Release manager

**What.** Cut, ran and back-merged **releases 24 through 32** across up to **10 repositories** — payments, internal, H\&D, life, CI, underwriting, shared libraries, quotes and the life web app.

*Note: this was in your notes as undated. Git history dates seven named releases to this window; the role is inferred from authorship of the release and backmerge merges rather than stated anywhere in prose, and you likely ran releases before this window too.*

---

### Pricing observability & production monitoring

**When:** Mar 2026 · **Role:** Authored the runbook

**What.** Built the production monitoring layer for the pricing rollout: six prebuilt CloudWatch Log Insights queries (end-to-end health, traffic by product, success/failure by product, hard engine failures, permission/DB-role errors, Lambda health, flag verification), Sentry triage links, and two dashboards — including one whose expected state is literally "count should always be 0" for unauthorized pricing updates.

**Why.** A feature-flagged migration of something this sensitive is only safe if you can see it. Also delivered the Sentry discrepancy alerting for pricing mismatches, rerouted to a dedicated channel so it wasn't lost in default Sentry noise.

**Impact.** Covers **12 Elastic Beanstalk log groups** (6 services × prod and prod-clone), **3 Lambdas** and **6 Sentry projects**.

---

### Production incident investigations — stale pricing & duplicate subscriptions

**When:** Dec 2025 – Feb 2026 · **Role:** Investigated and diagnosed; authored root-cause analyses and fix plans

**What.** Two root-cause investigations worth recalling as debugging stories:

**Stale price on the underwriting decision page.** With the new endpoints enabled, the decision flow skipped legacy quote recomputation, leaving the quote breakdown null — so the frontend silently fell back to a stale cached price after a smoker-status change. Database pricing was correct; the bug was in response shaping. Diagnosed by correlating OpenTelemetry trace IDs across three services' CloudWatch logs, tracing two failing change IDs end to end with exact timestamps. A second thread traced H\&D quote lookup 403/405 failures to a permissions token being passed where the request's own auth should have been forwarded. Stated confidence: **85%**.

**Duplicate Stripe subscriptions.** A time-of-check/time-of-use race — concurrent webhooks each passed an unlocked duplicate check and created separate subscriptions for the same policy, double-charging customers. Evidence: **3 subscription schedules for one policy within 16 seconds**, corroborated by **100 Sentry events** for missing subscription records, **33** for "subscription already exists", and **2** unique-constraint violations.

`⚠️ Both fixes were written as plans — confirm what actually shipped before claiming the resolution.`

---

### PolicyMe VS Code / Cursor editor theme

**When:** Jan 2026 · **Role:** Sole author · **Shipped** (v1.1.0, packaged `.vsix`)

**What.** Light and dark editor themes built from the design system's rebrand palette, with semantic highlighting.

**Why.** Small, but it put the brand's rebrand palette in front of engineers daily and made the design tokens tangible outside the product. `📌 metric needed: install/adoption count across the team.`

---

### Design system AI prototyping playground

**When:** Jan 2026 · **Role:** Built · ⚠️ **prototype — not shipped** (only build artifacts remain on disk; no `playground` script in `package.json`)

**What.** A local SPA inside the design system that replicated the production app shell so UI could be prototyped against real components — with a multi-select element annotator that exported per-element feedback as markdown into a Cursor-CLI agent hook, a draggable chat panel, and an inline prop editor backed by a component registry.

**Why.** Prototyping UI meant either mocking components outside the real system or running the whole app. This closed the loop between "annotate what's wrong on screen" and "hand that to a coding agent."

**Note for honest recall.** An independent review found unit tests and the production build passed, but that **the Playwright verification claimed during development did not exist in the repo**, and desktop nav/content offset parity with the real shell was not matched. Good material for a story about verifying agent output — less good as a shipped-feature claim.

---

### Social sign-on — hands-on delivery

**When:** Oct 2025 – Apr 2026 · **Role:** Debugged and shipped fixes yourself, alongside mentoring others through the rollout

**What.** Social sign-on appears elsewhere in this document as something you mentored new engineers through — but you also did hands-on delivery work on it. Consolidated the user-creation path in the social auth flow, replacing a special-case new-user handler with a single routine that merges emails into placeholder accounts and upserts account records; fixed duplicate accounts being created through the SSO path; resolved a language mismatch on the SSO journey; and handled tenant-level rollout control including turning the feature off per deploy where a tenant wasn't ready. Also tenant customization work on the joint-SSO disclaimer with EN/FR strings, and login-endpoint tracing for last-login-attempt tracking.

**Why.** Worth separating from the mentoring note: your review feedback credits you for mentorship on this project, and that's real, but the duplicate-account and account-merge work is your own debugging on a flow where a bug means a customer either can't log in or ends up with two accounts.

`⚠️ Dates from git (Oct–Nov 2025 for the account-merge and language fixes). The audit also links this to a form-bug ticket I couldn't confirm as SSO-related — that ticket number appears elsewhere as an unrelated magic-link issue, so I've described only what git confirms.`

---

### Design system, accessibility & multi-tenant theming

**When:** Jun 2024 – Sep 2025 (rebrand measured Q4 2024 → Q4 2025; library still releasing 2026\) · **Role:** Core contributor — foundational components, typed theming layer, a11y test framework · **Team:** Platform & Partnerships

**What.** Built out `@policyme/global-libjs-designsystem`, a MUI-based, fully-typed component library that replaced the legacy `global-libjs-layout` / `global-libjs-plugin` packages, and the theming architecture that lets it serve every white-label tenant. Contributed foundational components (Button, Modal, Tooltip, Select, Alert), the typed palette and theme typings, breakpoints, and the CI typecheck gate.

**Why.** The platform had to render a different brand for every partner tenant while a company-wide rebrand landed — and the old libraries couldn't express that without forking. A single typed system with a theme switch was the only way to ship a rebrand and onboard new partners without multiplying frontend work per tenant.

**How.** `@mui/base` \+ `@emotion/styled`, Rollup dual CJS/ESM with per-component submodules and generated TypeScript declarations, Storybook 8 deployed to S3/CloudFront, Percy visual snapshots, Figma Code Connect for design-token pull-through. The theming layer maps each `ThemeKey` to **two parallel palette maps — current and rebrand** — so a tenant can run legacy or rebrand styling from one switch, with an MUI theme-merge escape hatch for per-tenant quirks.

**Impact.**

- **\~45 components / 48 source modules, 83 icon components**, each with a Storybook story and a test file (45 of each)  
- **71 minor releases (1.0.0 → 1.70.0)** over \~26 months, 598 tags including RCs  
- **100% TypeScript** — 333 `.ts`/`.tsx` files, zero `.js`, in the library source  
- **13 tenant themes** (incl. CAA, BCL/Blue Cross) × current \+ rebrand palette variants from one provider  
- Customer research: one participant's trust in PolicyMe jumped **2/5 pre-rebrand → 4/5 post-rebrand**, specifically citing a more professional and mature experience  
- Lead designer's pre/post survey across design, engineering and QA — **"ship code faster" 2.67 → 4.40 avg** (positive agreement **22% → 85%**); **"maintain clean code" 2.33 → 4.15** (**17% → 80%** finding it easy to maintain); **documentation/discoverability 22% → 70%**; **clarification loops 2.94 → 3.80** (negative ratings **44% → 0%**); **handoff quality 3.28 → 3.85** (insufficient-detail reports **17% → 0%**); **sustainability 2.50 → 3.80** (maintenance-debt concerns down **90%**)

**Accessibility specifically.** Designed and rolled out the automated a11y framework on axe: **44 of 45 design system component tests run `jest-axe`**; **58 a11y suites** in the life web app (Cypress \+ `cypress-axe`) and **39 browser a11y tests** in the H\&D web app, gated to **5 WCAG rule sets** (wcag2a, wcag21a, wcag2aa, wcag21aa, wcag22aa) with HTML reports published as CI artifacts. Survey impact: the "impossible to maintain" sentiment for accessibility was eliminated — **low ratings 61% → 5%**, ease-of-maintenance **2.17 → 3.75**. `📌 metric needed: a11y violation count before/after — no before/after violation numbers exist anywhere in the repos.`

---

### Shared ESLint / Prettier / TypeScript tooling rollout (PART-1568, DevX guild)

**When:** Aug – Sep 2025 · **Role:** Built and rolled out · **Team:** Platform & Partnerships / DevX guild

**What.** Replaced per-repo, airbnb-era lint configs across the frontend estate with four shareable config bases (lib and webapp × ESLint and Prettier) consumed by every repo, on ESLint 9 flat config, plus Husky \+ lint-staged pre-commit hooks.

**Why.** Every repo had drifted to its own standards, so code review burned time on style and real policy violations had no enforcement point. This is the "clean code / DevX guild" work — making standards self-enforcing rather than a document nobody reads.

**How.** Shareable bases in `global-libjs-utils`, **6 custom org policy rule plugins** — including `noDirectPricingState` (which enforces the Major Risk Pricing lockdown at lint time), `noEmptyPromiseReject`, `noDefaultMessage`, `segment-track-event` and Flagsmith public-class guards — and a **ratchet script** that counts `eslint-disable` comments and fails CI if a repo goes above its recorded baseline.

**Impact.** **7 repos** on the shared flat config, **5** with pre-commit hooks, **5** carrying ratchet baselines. Setup guide documented for the team. `⚠️ The ratchet baselines are still permissive (max 9999 in 4 repos, 999 in one) — the mechanism shipped but hasn't been tightened. Worth noting honestly, or worth tightening before you cite it.`

---

### Segment analytics

`⚠️ Scope correction: your note says "CAA Quebec Segment testing" and implies early work. No 2023 Segment work exists in these repos. The only Segment evidence is Nov 2025 — passing user ID into Segment identify calls on two web apps — plus a custom ESLint rule enforcing Segment event tracking (Sep 2025). Either the CAA Quebec testing wasn't code-tracked, or the memory is attaching to a different piece of work. Worth reconstructing before you use it.`

---

### Partner & tenant onboarding — BCL (Blue Cross) and a bank-affiliated tenant

**When:** Apr 2024 – Mar 2025 · **Role:** Led the launches — custom feature builds, infrastructure setup, QA to go-live

**What.** Took two B2B2C partnerships from nothing to live on the platform. Per-tenant work ran the full depth of the stack: Stripe product IDs and coupons per tenant, tenant-specific policy contract document fields (including exclusions and plan naming for term life), welcome-package document templates, tenant object-storage folder provisioning, partner plan-type mappings into the claims integration, tenant-driven fonts and theming, and per-tenant feature flags to disable products a given partner doesn't sell.

**Why.** Each new partner is a revenue line, and the whole point of the multi-tenant platform is that onboarding one shouldn't require forking the product. These two launches are what proved that.

**Impact.** BCL (Blue Cross) spanned **10 repositories** Apr–Jul 2024 through to go-live; the bank-affiliated tenant spanned **20 repositories** Dec 2024 – Mar 2025, with tenant-specific work appearing across **15**. `📌 metric needed: policies sold or revenue through these partners post-launch. Absent everywhere — and for a partnership launch this is the number that matters most.`

---

### HBM — external claims partner integration

**When:** Dec 2023 – Apr 2025 · **Role:** Led delivery with 3 non-senior engineers; designed the APIs

**What.** Built the plan-member side of the integration with an external claims-processing partner whose system is customer-facing during claims: alternate-ID mapping between platform accounts and partner member records, member and dependent upsert and sync, bilingual (EN/FR) language propagation, and an enriched member lookup. Later extended to new tenants and given an automated partner-API health check.

**Why.** The partner supplied a critical customer-facing claims system, and the integration was a launch dependency for a new insurance product.

**How.** A Flask service fronting the partner's API, with a client SDK generated from their OpenAPI spec, integration tests that run against the partner's real test environment with a mock fallback, and a dedicated Postgres database with row-level security for member data.

**Impact.** **142 commits** across the integration; the service exposes **22 routes** today. Successfully launched the new insurance product it gated. `📌 metric needed: members onboarded or claims volume processed.`

---

### Pricing band framework (tenantized)

**When:** Nov – Dec 2024 · **Role:** Built

**What.** Reworked coverage-band lookup into a **per-tenant band configuration**, with explicit backwards-compatible support for the legacy CAA rate table, plus a generated test corpus split across quotes and renewals.

**Why.** New rate tables needed to ship for the PolicyMe brand on a fixed December effective date without breaking the CAA white-label, which was still on the legacy table. Tenantizing the band config is what let both coexist.

**Impact.** Shipped to production on schedule for the December rate-table effective date; reconciled quote-versus-renewal pricing discrepancies in the process.

---

### MIB reporting service & backlog clearance

**When:** Mar – Jun 2024 · **Role:** Sole author of the service; mentored a junior engineer through the design

**What.** Built `global-restapi-mib` from scratch — a service that validates underwriter-entered classification codes against the industry data bureau and reports them, replacing manual submission by the customer-facing team. Then wrote a backfill script to clear the accumulated backlog of unreported codes.

**Why.** Reporting was manual, so it fell behind, and a backlog of unreported underwriting data is a compliance exposure as well as a drag on the team's capacity.

**How.** XML over mutual TLS with the bureau (separate validate and report transaction types), client certificates base64-encoded in AWS Secrets Manager, tenantized auth keys per partner, tenant-ID middleware on every request, and a routing rule that sends internal-email applications to the test certificate so test data can never reach the bureau's production system. Five endpoints.

**Impact.** Backfill processed **690 policies covering 1,769 codes**. Freed the customer-facing team from manual reporting.

`⚠️ Correction worth knowing: your note says the backlog was "reduced to zero." The logs don't support that — the 690-policy run was a dry run recording 1,448 successes and 325 failures, and the live run captured in the logs covered 34 policies (54 succeeded, 39 failed). Either the zero-backlog outcome came later and wasn't logged, or the claim overstates it. Worth checking before you repeat it.`

---

### Permanent life insurance launch

**When:** Feb – Mar 2024 · **Role:** Led a team of 3 non-senior engineers

**What.** Added permanent life as a sellable product end to end — maturity-date modelling through the shared database and utility libraries, Stripe product and price support, and account flow defaults.

**Why.** A new product line, requiring coordination across several systems and with product owners, managers and other stakeholders.

**Impact.** The release was back-merged across **10+ repositories**. Launched successfully. `📌 metric needed: policies sold / revenue contribution.`

---

### Multi-tenant object storage — the PaaS foundation

**When:** Nov 2023 (Q4) · **Role:** Owned the storage and tenant-isolation slice of the company-wide PaaS release

**What.** Re-architected the document storage layer for multi-tenancy: replaced a single global storage client with a connection pool holding **one client per tenant**, each authenticated as a tenant-scoped bot user that can only see that tenant's folder, with re-initialization keyed on tenant ID and ordered behind the tenant resolver.

**Why.** This is the one that mattered structurally. Documents are the most sensitive data the platform holds, and strict isolation between tenants was the precondition for offering the platform as a service at all. It's what enabled the org to launch its PaaS offering, where other insurance providers run their own B2C business on PolicyMe's platform — the foundation the entire partnership business now sits on.

**Impact.** The PaaS release touched **18 repositories**; your slice merged into **11**. First live tenant separation (PolicyMe and CAA) documented Nov 2023\. `📌 No metrics — it predates most measurement here. The honest framing is structural: this unlocked the PaaS/B2B2C business line, and every partner launch since (CAA, BCL, and the bank-affiliated tenant) depends on it.`

---

### Two-factor authentication on accounts

**When:** Nov 2023 · **Role:** Supporting contributor — built the accounts page slice (phone number validation for accounts with no number on file, plus theming and translation), under a 2FA release owned by another engineer.

`⚠️ Your note listed "Accounts 2FA" without qualification. The core 2FA implementation — the OTP table and auth token work — was authored by someone else. Claim the page slice, not the feature.`

---

### Payment processor migration to Stripe

**When:** Mar – Oct 2023 · **Role:** Architected and built; primary author of the payments service

**What.** Two halves. **Built the payments service essentially from the ground up** — customer creation, subscription creation with schedule phases, first-invoice finalization and default payment method attachment, customer portal sessions, and the full webhook receiver with signature verification and per-event handlers. Then **migrated the live customer base off the previous processor**: an export/match/migrate/reconcile toolchain that pulled subscriber data from the old processor, matched it to platform records by user ID, name and email, created Stripe customers and subscriptions, and re-ran per discount cohort (no discount, lifetime, 10%, joint annual, exclusive perk).

**Why.** Stripe became the payment backbone for all recurring premiums. A migration of live recurring billing has no safe failure mode — every customer must keep being charged the right amount, once, without interruption.

**How.** Flask service with a documented four-step payment flow; Sentry capture and logging middleware; webhook signature verification and race-condition handling; timezone and proration correctness fixes. Migration scripts ran with a dry-run mode against production database clones, produced reconciliation reports, and synced migrated records to the CRM for the customer service team. Collaborated with VPs, Finance, CS and both processors throughout.

**Impact.**

- **8,161 customers mapped** from the old processor to Stripe, from an export of **8,118 subscribers**  
- **282 unmatched exceptions** isolated for manual handling and **8 duplicate customer codes** resolved  
- **Zero unsuccessfully migrated subscriptions** in the final results file  
- **119 commits** in calendar 2023 building the service

`This is the strongest quantified story in your pre-2025 work — a live billing migration of 8,000+ paying customers with a zero-failure reconciliation.`

---

### Employee & affiliate discount

**When:** Mar – Apr 2023 (first weeks at PolicyMe) · **Role:** Release owner

**What.** Shipped employee and affiliate discounts end to end — discount setup in the shared database library, advisor assignment for discounted applicants, CRM sync routing these customers to a dedicated CS representative, and the front-end copy and selector changes.

**Impact.** Merged across **9 repositories**. A full-stack, cross-repo release inside the first two months on the job.

---

# Part 3 — Reference

> Context that isn't a project entry but is worth keeping: role history, team mission, performance review feedback, and goals. Not date-sorted with the entries above.

## Role & team history

| Period | Title | Team | Focus |
| :---- | :---- | :---- | :---- |
| Feb 2023 – Dec 2023 | Senior Software Engineer | Platform | Stripe / payments migration, white-labelling, multi-tenancy foundations |
| 2024 – Q1 2026 | Senior Software Engineer | Platform & Partnerships | Tenantization, Major Risk Pricing, a11y / design system / rebrand theming, platform migrations and improvements, partner onboarding, mentoring |
| Q2 2026 – present | Senior Software Engineer | Special AI Projects (SOAI), reporting to CTO | Building the org's AI and agents platform for internal and external AI/agent usage |

*Started at PolicyMe February 2023\.*

## Team mission — Partnerships & Platform

**🏹 Mission:** Build and evolve a reliable, partner-ready platform that powers today's business, while incubating the next generation of features, products, and partnerships through high-impact, special projects. *(An agile team that should expect disruption as new and exciting opportunities arise.)*

**🏛️ Core pillars:**

1. Delivering ongoing platform (cross-product) improvements & builds (e.g. Social Sign-On, Apple/Google Pay)  
2. Developing partner-specific requests & requirements (e.g. update CAA CCG links, French and logo updates for BCL)  
3. Providing engineering support for non-engineering teams (e.g. H\&D SEO for Growth, Data E2E funnel for the Data team)  
4. Building business cases and conducting POCs for special projects (e.g. Growth team initiatives, new product lines)  
5. Activating new partnerships or products

**Where we are today:** In recent quarters the team has spent most of its capacity on pillars 1–3, with significant resourcing committed to stabilizing and improving the core platform through targeted fixes and enhancements, including for partners. This work protects the experience of our customers and partners, safeguards revenue, and unblocks other teams so they can move quickly on top of a dependable foundation.

**Where we're going:** Shift from a primarily reactive "fix and unblock" team to a team that spends meaningful time delivering high-impact special projects and partnerships. In practice:

- Owning a single intake and triage funnel for partner and cross-tenant ideas, turning noisy inbound asks into clear engineering and business opportunities  
- Leading early research, discovery and business casing for major special projects and new product concepts before they require heavy engineering investment  
- Driving the launch of new partnerships or the expansion of existing partnerships, in collaboration with other product teams

While continuing to deliver on platform improvements & builds, triaged requests from existing partners, and engineering support for other teams.

## Performance review feedback — 2025

*What are 1–2 things you've observed this person grow or excel at that they should continue?*

- **Complex problem solving:** Abraham has been successful at working through complex technical problems. His work on the pricing Major Risk body of work stands out, where he effectively broke down a large project into more manageable parts and documented it thoroughly. This preparation led to a successful review with the engineering managers.  
- **Mentorship:** Abraham has made a positive impact on the team by mentoring new hires. His guidance has been invaluable in helping them integrate and grow within the team. Through code reviews, ad-hoc meetings and backlog grooming he's able to support the continuing development of the team.  
- **AI adoption and knowledge sharing:** Abraham has been a pioneer in AI adoption within the company. His contributions to the engineering department meetings, where he shares his knowledge and insights, have significantly driven the uptake of AI in the department.

**Development areas raised:** project ownership and accountability (missed events / release delays), and pushing process improvements and best practices to the "last mile."

## Individual goal setting — 2026

### Goals

**1\. Ship a meaningful customer-facing AI feature in a core product journey.** Lead/contribute the technical delivery of at least one customer-facing AI experience that reduces pre-purchase uncertainty and/or enables more confident self-serve decisions (e.g. policy-grounded "Am I covered?" assistant, AI-powered advice calculator, or similar embedded in a Life/CI, H\&D or H\&A flow).

- Supports the company pillar of using AI as a growth engine and reduces friction in pre-purchase decision-making  
- Builds on strengths in complex problem solving and AI adoption/education, while pushing into "last-mile" execution (shipped product, not just demos/talks)  
- *Success measures:* uplift in conversion or reduced "contact us"/advisor escalations on targeted journeys; positive qualitative feedback on clarity/trust of coverage explanations

**2\. Operationalize agentic development and SDLC standards for the team.** Drive a concrete SDLC and engineering excellence program for at least one backend domain (e.g. payments or pricing) and a small set of frontend surfaces:

- *Technical standards:* stricter type-checking and schema validation, clearer inter-service and external API contracts, and a baseline of linting \+ automated tests (aligned with the testing pyramid) baked into everyday workflows — including a standard "AI Development Harness" within our SDLC  
- *AI-augmented development:* operationalize practical AI workflows (Cursor rules, agent skills, cloud agents) so teams actually use them day to day, not just in ad-hoc experiments  
- *Success measures:* reduced PR cycle time, fewer regressions caught late in QA, improved test coverage / static checks in targeted repos, regular usage of AI dev flows by the team

**3\. Strengthen technical leadership, ownership and delivery reliability on cross-team initiatives.** Be seen as a reliably accountable technical lead on 1–2 multi-squad projects (e.g. animation \+ mobile UX improvements, Major Risk Pricing \+ clean-ups, or SDLC/AI initiatives that cut across services):

- Owning the end-to-end delivery plan (breaking down work, sequencing, risks, comms)  
- Being reliable on key rituals (kick-offs, hackathons, release cut decisions, demos)  
- Proactively communicating risks and trade-offs so partners aren't surprised by slips  
- *Success measures:* on-time (or proactively re-baselined) delivery for the majority of owned milestones; no missed critical meetings on the critical path; clear stakeholder feedback of dependability as a TL

### Behaviours / competencies to grow

**Consistent execution and reliability as an owner / tech lead.** Deepen the ownership muscle so that when on the critical path, others can reliably depend on me: treating key events (hackathon kick-offs, major releases, cross-team ceremonies) as non-negotiable commitments with back-up plans; proactively communicating status, risks and trade-offs early; being explicit about what I'm owning vs. where I'm supporting.

**Change management and "last-mile" adoption of AI and process improvements.** Grow from "AI/engineering evangelist" to "change agent who lands adoption": designing changes with onboarding paths (playbooks, examples, office hours); partnering with EMs/TLs to pilot with a few teams first then scale; measuring adoption and impact (AI usage in repos, reduced manual toil, fewer bugs).

### How my manager can support me

- **Clarify and align on where I should lead AI product work** — help identify and secure 1–2 concrete product opportunities where I can be technical lead for a customer-facing AI feature; align on success metrics up front  
- **Create space and sponsorship for SDLC / AI-for-engineering initiatives** — protected time and explicit mandate for at least one backend domain and its frontend surfaces, rather than off the side of my desk; help with cross-team alignment so standards and tools have the right stakeholders and a clear rollout path  
- **Coaching and feedback on ownership & reliability** — regular specific feedback on how I'm showing up as an owner; partner to define behavioural commitments (no-surprise rule for deadlines, standards for communicating conflicts) and hold me accountable in 1:1s and mid-cycle check-ins  
- **Visibility and growth opportunities for technical leadership & mentorship** — continue putting me in positions to mentor engineers and lead cross-team technical discussions, with feedback on how effectively I'm enabling others; visibility with relevant leads so AI and process improvements tie into broader 2026 strategy and OKRs

## Source

- Brag document concept: [https\://jvns.ca/blog/brag-documents/](https://jvns.ca/blog/brag-documents/)

