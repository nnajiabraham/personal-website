# Site Copy: nnajiabraham.com

Final production copy for the TanStack Start rebuild of nnajiabraham.com. Every slot is labelled for direct mapping to components and frontmatter.

## Decisions

- **Projects page (`/projects`, nav label `Work`):** Keep `/projects` as a single scannable page with all 11 NDA-safe work entries opened up in grouped sections (plus side projects at the bottom), rather than separate per-project detail routes. Under NDA constraints, each item is strongest as a crisp Problem / What I did / Outcome block; opening them in one scroll lets a recruiter on a phone read Abraham's full track record without tapping 11 accordions, while top nav labels `Writing` (`/blog`) and `Work` (`/projects`) stay consistent with the Home filter chips.
- **Home index selection:** Feature the 4 strongest work entries (`work.agents_platform`, `work.agent_shipping`, `work.email_scanner`, `work.stripe_migration`) alongside the external PolicyMe Engineering post, recent migrated posts, and the lo-fi music row. The mockup's placeholder talk row is omitted until a public recording exists; its badge slot is kept below for later use.
- **Held work entry:** The `Internal "build apps with AI" platform` entry marked `hold` in `content-migration.md` is excluded from Projects.

## Global

- `global.site.name`: `Abraham Nnaji`
- `global.site.title_role`: `Senior Software Engineer`
- `global.site.location`: `BC, Canada`
- `global.site.email`: `nnaji.abraham+web@gmail.com`
- `global.site.email_href`: `mailto:nnaji.abraham+web@gmail.com`
- `global.skip_link`: `Skip to content`
- `global.brand.aria_label`: `Abraham Nnaji, home`

### Navigation

- `global.nav.aria_label`: `Primary`
- `global.nav.home`: `Home` (`/`)
- `global.nav.about`: `About` (`/about`)
- `global.nav.writing`: `Writing` (`/blog`)
- `global.nav.work`: `Work` (`/projects`)
- `global.nav.resume`: `Resume` (`/resume`)
- `global.nav.contact`: `Contact` (`/contact`)

### Socials

- `global.socials.github.label`: `GitHub`
- `global.socials.github.handle`: `nnajiabraham`
- `global.socials.github.url`: `https://github.com/nnajiabraham`
- `global.socials.linkedin.label`: `LinkedIn`
- `global.socials.linkedin.handle`: `in/nnajiabraham`
- `global.socials.linkedin.url`: `https://www.linkedin.com/in/nnajiabraham`
- `global.socials.medium.label`: `Medium`
- `global.socials.medium.handle`: `@nnajiabraham`
- `global.socials.medium.url`: `https://medium.com/@nnajiabraham`
- `global.socials.twitter.label`: `Twitter/X`
- `global.socials.twitter.handle`: `@nnajiabraham`
- `global.socials.twitter.url`: `https://twitter.com/nnajiabraham`
- `global.socials.spotify.label`: `Spotify`
- `global.socials.spotify.handle`: `Artist page`
- `global.socials.spotify.url`: `https://open.spotify.com/artist/4nea0DllTPwOWq3lWNZE8Q`
- `global.socials.youtube.label`: `YouTube`
- `global.socials.youtube.handle`: `Album playlist`
- `global.socials.youtube.url`: `https://youtube.com/playlist?list=OLAK5uy_nOHGSScfouChxDb1TgdJb78s-gFCJEWbw`
- `global.socials.rss.label`: `RSS`
- `global.socials.rss.url`: `/rss.xml`

### Footer

- `global.footer.lead`: `Recruiting, a question about a post, or a soccer take. Email works best.`
- `global.footer.email_label`: `nnaji.abraham+web@gmail.com`
- `global.footer.email_href`: `mailto:nnaji.abraham+web@gmail.com`
- `global.footer.status.prefix`: `status:`
- `global.footer.status.items`:
  - `building engineering platforms`
  - `powering production agents`
  - `listening to lo-fi`
  - `flying: PPL in progress`
  - `wiring Arduino garden sensors`
  - `watching the F1 midfield`
- `global.footer.copyright`: `© 2026 Abraham Nnaji · BC, Canada · no tracking`

### Shared UI controls

- `global.ui.copy`: `Copy`
- `global.ui.copied`: `Copied`

## Home

### Meta

- `home.meta.title`: `Abraham Nnaji · Senior Software Engineer`
- `home.meta.description`: `Senior Software Engineer in BC, Canada. Building engineering platforms for production agents and developer workflows. Previously multi-tenant PaaS, payments, and AWS.`

### Hero

- `home.hero.eyebrow`: `Senior Software Engineer · BC, Canada`
- `home.hero.name`: `Abraham Nnaji`
- `home.intro.role`: `I'm currently building engineering platforms that power production agents and improve developer workflows.`
- `home.intro.body`: `That means shared cloud infrastructure, shipping pipelines with eval gates, and tracing that explains why a run failed or got expensive. Before agents, I built multi-tenant PaaS systems, ran live payments migrations, and managed a lot of AWS.`
- `home.hero.cta_primary.label`: `Email me`
- `home.hero.cta_primary.href`: `mailto:nnaji.abraham+web@gmail.com`
- `home.hero.cta_secondary.label`: `Resume (PDF)`
- `home.hero.cta_secondary.href`: `/resume`
- `home.hero.photo.file`: `docs/2026-09-site-redesign/mockups/assets/headshot-bw.jpg`
- `home.hero.photo.alt`: `Black and white studio portrait of a smiling bearded man in a dark blazer over a light crew-neck T-shirt against a dark background.`

### Facts line

- `home.facts.aria_label`: `At a glance`
- `home.facts.role.label`: `Role`
- `home.facts.role.value`: `Senior Software Engineer`
- `home.facts.now.label`: `Now`
- `home.facts.now.value`: `Engineering platforms for production agents`
- `home.facts.before.label`: `Before`
- `home.facts.before.value`: `Multi-tenant PaaS, payments, AWS`
- `home.facts.base.label`: `Base`
- `home.facts.base.value`: `BC, Canada`
- `home.facts.off_duty.label`: `Off duty`
- `home.facts.off_duty.value`: `Lo-fi, Arduino, gardening, F1, student pilot`

### Interactive index

- `home.index.sr_heading`: `Writing, work, and music`
- `home.index.search.label`: `Filter writing, work, and music`
- `home.index.search.placeholder`: `Filter writing, work, music...`
- `home.index.count.all`: `{n} entries`
- `home.index.count.filtered`: `{n} of {total}`
- `home.index.chips.aria_label`: `Show`
- `home.index.chips.all`: `All`
- `home.index.chips.writing`: `Writing`
- `home.index.chips.work`: `Work`
- `home.index.chips.music`: `Music`
- `home.index.legend.filter`: `filter`
- `home.index.legend.move`: `move`
- `home.index.legend.open`: `open`
- `home.index.kind.work`: `work`
- `home.index.kind.post`: `post`
- `home.index.kind.external`: `external`
- `home.index.kind.note`: `note`
- `home.index.kind.talk`: `talk`
- `home.index.kind.music`: `music`

### Featured entries on Home

- `home.index.work_featured`: `work.agents_platform`, `work.agent_shipping`, `work.email_scanner`, `work.stripe_migration` (full copy in `## Projects`)
- `home.index.writing_featured`: `writing.external.policyme_cove` (copy in `## Writing/Blog`), plus the 3 most recent posts from `## Posts` (`writing-a-linkedlist-in-golang`, `ubuntu-ultrawide-monitor-fix`, `installing-docker-on-ubuntu`)
- `home.index.talk_note`: No talk row at launch; reuse `home.index.kind.talk` when a public recording is published.

### Music row

- `home.index.music.title`: `I also make lo-fi. This is the album.`
- `home.index.music.description`: `Click to load the Spotify player. Also available as a YouTube playlist, with more tracks on my Spotify artist page.`
- `home.index.music.meta`: `Lo-fi · Spotify · YouTube`
- `home.index.music.play_aria_label`: `Play the album on Spotify`
- `home.index.music.embed_title`: `Spotify album player`
- `home.index.music.album_url`: `https://open.spotify.com/album/4uDZESDQhmIwc47G8Qesko`
- `home.index.music.artist_url`: `https://open.spotify.com/artist/4nea0DllTPwOWq3lWNZE8Q`
- `home.index.music.artist_link_label`: `Spotify artist page`
- `home.index.music.youtube_url`: `https://youtube.com/playlist?list=OLAK5uy_nOHGSScfouChxDb1TgdJb78s-gFCJEWbw`
- `home.index.music.youtube_link_label`: `YouTube playlist`

### Empty filter state and footnote

- `home.index.empty.prefix`: `Nothing matches that. Try`
- `home.index.empty.suggestions`: `agents`, `stripe`, `lo-fi`
- `home.index.empty.full`: `Nothing matches that. Try agents, stripe, or lo-fi.`
- `home.index.footnote.stamp`: `Cleared for release`
- `home.index.footnote.text`: `Work I can talk about. The rest is under NDA, which is a compliment to the work.`
- `home.index.more_work.label`: `All work`
- `home.index.more_work.href`: `/projects`
- `home.index.more_writing.label`: `All writing`
- `home.index.more_writing.href`: `/blog`

## About

### Meta

- `about.meta.title`: `About · Abraham Nnaji`
- `about.meta.description`: `Senior Software Engineer in BC, Canada building platforms for production agents and developer workflows. Outside work: lo-fi music, Arduino, gardening, F1, and flight training.`

### Header

- `about.header.eyebrow`: `About`
- `about.header.heading`: `Senior Software Engineer. Now: platforms for production agents. Before: multi-tenant PaaS, payments, AWS.`
- `about.header.lede`: `I like the layer between an engineer having an idea and a team running it safely in production. That is where most of my work sits. Based in BC, Canada; email is the best way to reach me.`
- `about.photo.headshot.file`: `docs/2026-09-site-redesign/mockups/assets/headshot-bw.jpg`
- `about.photo.headshot.alt`: `Black and white studio portrait of a smiling bearded man in a dark blazer over a light crew-neck T-shirt against a dark background.`
- `about.photo.headshot.caption`: `Abraham Nnaji · BC, Canada`

### Work

- `about.work.heading`: `Work`
- `about.work.p1`: `I'm a Senior Software Engineer currently building engineering platforms that power production agents and improve developer workflows. Most days that means versioned cloud modules, shipping stacks with prompt promotion and eval gates, and guardrails wired into starter templates so authors do not have to remember them.`
- `about.work.p2`: `Before agents, I spent several years building a developer platform for a multi-tenant product: storage isolation so partner brands could run on shared infrastructure, a live payments migration with no safe failure mode, a pricing service locked down to a single write funnel, and a typed design system that held together through a rebrand. I led technical designs and small teams on several of those launches, and release-managed more repositories than I care to count.`

### How I work

- `about.how.heading`: `How I work`
- `about.how.item_1.title`: `Reversible first steps.`
- `about.how.item_1.body`: `An interim architecture with a stated migration path beats an end-state build I cannot justify yet.`
- `about.how.item_2.title`: `Divergence is not a defect.`
- `about.how.item_2.body`: `In review, I separate deliberate trade-offs from bugs and verify high-severity findings in the source myself.`
- `about.how.item_3.title`: `Enablement over gatekeeping.`
- `about.how.item_3.body`: `The best control is the one that lets a team say yes.`
- `about.how.item_4.title`: `Honest about noise.`
- `about.how.item_4.body`: `If a gain sits within run-to-run variance, I say so and wait for a larger sample.`
- `about.how.item_5.title`: `Leave the map better than you found it.`
- `about.how.item_5.body`: `Cold takeovers and tricky incidents get written up for whoever lands there next.`

### Outside work

- `about.outside.heading`: `Outside work`
- `about.outside.pilot.photo.file`: `docs/2026-09-site-redesign/mockups/assets/cessna.jpg`
- `about.outside.pilot.photo.alt`: `Standing on a sunny airport apron beside a white Cessna Skyhawk with orange stripes, wearing sunglasses and giving two thumbs up.`
- `about.outside.pilot.photo.caption`: `Student pilot · PPL in progress`
- `about.outside.pilot.body`: `I'm a student pilot working toward a private licence. Flying rewards the same habits as platform engineering: checklists, honest debriefs, and never trusting a single instrument.`
- `about.outside.music.body`: `I make lo-fi music. There is an album on Spotify and YouTube, linked on the home page because I'm proud of it and slightly self-conscious, in roughly equal measure.`
- `about.outside.garden.photo.file`: `docs/2026-09-site-redesign/mockups/assets/overalls-greenery.jpg`
- `about.outside.garden.photo.alt`: `Sitting on a low stone wall in front of dense evergreen foliage, wearing sunglasses and black overalls with one strap unbuckled.`
- `about.outside.garden.photo.caption`: `Outdoors · garden season`
- `about.outside.garden.body`: `I spend warm months in the garden and tinker with Arduino and small electronics, mostly sensors and small builds that keep me close to hardware.`
- `about.outside.f1.photo.file`: `docs/2026-09-site-redesign/mockups/assets/f1-grid.jpg`
- `about.outside.f1.photo.alt`: `Sitting inside a painted starting-grid box on the asphalt track at the Montreal Grand Prix, smiling and miming a steering wheel while spectators walk behind under a yellow Pirelli banner.`
- `about.outside.f1.photo.caption`: `Grid walk · Canadian Grand Prix, Montreal`
- `about.outside.f1.body`: `I watch a lot of soccer and Formula 1, and I have strong opinions about the midfield. Every so often I go to a rave with friends and come back with fewer opinions.`
- `about.outside.privacy.body`: `I'm a bit private online. This site covers what I want to share; the rest is for people who ask over coffee.`

### Elsewhere

- `about.elsewhere.heading`: `Elsewhere`
- `about.elsewhere.items`: Email (`nnaji.abraham+web@gmail.com`), GitHub, LinkedIn, Medium, Twitter/X, Spotify, YouTube (use URLs and handles from `## Global`).

## Projects

### Meta and page header

- `projects.meta.title`: `Work · Abraham Nnaji`
- `projects.meta.description`: `Selected engineering work by Abraham Nnaji across AI agent platforms, developer tooling, payments migrations, multi-tenant systems, and side projects.`
- `projects.eyebrow`: `Work`
- `projects.heading`: `Cleared for Release`
- `projects.intro`: `Work I can talk about. The rest is under NDA, which is a compliment to the work.`
- `projects.field.problem`: `Problem`
- `projects.field.what_i_did`: `What I did`
- `projects.field.outcome`: `Outcome`

### Group headings

- `projects.group.agents`: `Agents platform (current)`
- `projects.group.devx`: `Developer platform and infrastructure`
- `projects.group.payments`: `Payments and multi-tenancy`
- `projects.group.frontend`: `Frontend and design systems`
- `projects.group.automation`: `Automation`
- `projects.group.side`: `Side projects`

### Agents platform (current)

#### `work.agents_platform` (featured on Home)

- `work.agents_platform.title`: `Shared infrastructure for an org-wide agents platform`
- `work.agents_platform.summary`: `Versioned infrastructure-as-code module families, on-demand environments with a TTL, and a one-repo-per-agent model.`
- `work.agents_platform.meta`: `current · platform`
- `work.agents_platform.problem`: `Letting every team assemble its own agent runtime, networking, and databases slows shipping and creates inconsistent boundaries across production.`
- `work.agents_platform.what_i_did`: `Designed and built the shared platform layer: versioned infrastructure-as-code module families (runtimes, gateways, invokers, memory, networking, managed Postgres), on-demand environments with a TTL, and a one-repo-per-agent model. Wrote the multi-milestone plan from proof-of-concept to multi-team production.`
- `work.agents_platform.outcome`: `A repeatable platform layer teams deploy agents onto, backed by a phased plan from proof-of-concept to multi-team production.`
- `work.agents_platform.tags`: `aws`, `opentofu`, `platform`, `agents`

#### `work.agent_shipping` (featured on Home)

- `work.agent_shipping.title`: `A shipping stack for agents: CI/CD, prompt promotion, evals, and tracing`
- `work.agent_shipping.summary`: `Scoped cloud builds, pinned prompt releases with eval gates, and starter-template tracing with working cost attribution.`
- `work.agent_shipping.meta`: `current · devx`
- `work.agent_shipping.problem`: `Prompt edits can change production behaviour as much as code, yet teams often push them without version pins, automated evals, or reliable cost visibility.`
- `work.agent_shipping.what_i_did`: `Built a pipeline where CI orchestrates, cloud build executes, and deploy roles stay scoped. Treated prompts as releases with pinned versions, a multi-category golden eval harness, and approval gates that do not require production access. Wired tracing into the agent template and root-caused broken token and cost attribution on a streaming path.`
- `work.agent_shipping.outcome`: `Auditable, eval-gated agent releases and working per-run token and cost tracking out of the box.`
- `work.agent_shipping.tags`: `ci-cd`, `evals`, `observability`, `agents`

#### `work.regulated_rag`

- `work.regulated_rag.title`: `Retrieval-augmented classifier for a regulated coding task`
- `work.regulated_rag.summary`: `Embeddings and HNSW retrieval paired with candidate-only generation and deterministic post-checks.`
- `work.regulated_rag.meta`: `agents · rag`
- `work.regulated_rag.problem`: `Mapping free-text disclosures to a strict regulated code set leaves no room for a model to invent invalid codes or drift without an audit trail.`
- `work.regulated_rag.what_i_did`: `Primary author of a retrieval-augmented agent combining embeddings, HNSW retrieval, candidate-only generation (the model can pick from retrieved candidates, never invent), and deterministic post-checks. Hardened ingest performance, eval harnesses, and prompt auditability for production.`
- `work.regulated_rag.outcome`: `Production-ready classification with constrained outputs, measurable evals, and full prompt auditability.`
- `work.regulated_rag.tags`: `rag`, `pgvector`, `python`, `evals`

### Developer platform and infrastructure

#### `work.email_scanner` (featured on Home)

- `work.email_scanner.title`: `Security scanner that turned "no" into self-serve`
- `work.email_scanner.summary`: `HTML scanning, sanitization, secret detection, and a CI-gated publish path for AI-assisted customer email modules.`
- `work.email_scanner.meta`: `security · enablement`
- `work.email_scanner.problem`: `Non-engineering teams wanted to use AI design tools for customer-facing email modules, where raw generated output risks leaking secrets or shipping unsafe markup.`
- `work.email_scanner.what_i_did`: `Built a scanner, sanitizer, and secret detector and placed them in front of a CI-gated publish path.`
- `work.email_scanner.outcome`: `Safe self-serve publishing for non-engineering teams, later extended across tenants. The control was the thing that let the org say yes.`
- `work.email_scanner.tags`: `security`, `ci-cd`, `enablement`

#### `work.skills_library`

- `work.skills_library.title`: `Shared skills library for AI-assisted engineering`
- `work.skills_library.summary`: `From a personal toolkit to a shared engineering repo with selective install, lint, and CI security scanning.`
- `work.skills_library.meta`: `devx · ai-tooling`
- `work.skills_library.problem`: `Useful AI-assisted coding workflows tend to stay stuck on individual laptops, while dumping everything into one repo makes adoption noisy and hard to vet.`
- `work.skills_library.what_i_did`: `Seeded the shared repository from a personal toolkit, then drove the move from all-or-nothing cloning to selective install with linting and security scanning in CI.`
- `work.skills_library.outcome`: `Grew into an org-wide library with dozens of skills and multiple contributors. Being out-contributed was the success metric.`
- `work.skills_library.tags`: `devx`, `ai-tooling`, `open-source-style`

### Payments and multi-tenancy

#### `work.stripe_migration` (featured on Home)

- `work.stripe_migration.title`: `Live payment-processor migration to Stripe`
- `work.stripe_migration.summary`: `Built the payments service and migrated thousands of live recurring subscribers with dry-run and reconcile tooling.`
- `work.stripe_migration.meta`: `payments · migrations`
- `work.stripe_migration.problem`: `Moving thousands of live recurring subscribers off a previous payment processor has no safe failure mode: every customer has to keep charging accurately, exactly once.`
- `work.stripe_migration.what_i_did`: `Architected and mostly built the payments service (subscriptions, webhooks, customer portal), then built dry-run and reconciliation tooling plus CRM sync for support.`
- `work.stripe_migration.outcome`: `Completed the live migration across thousands of subscribers with zero failed migrations at final reconciliation.`
- `work.stripe_migration.tags`: `stripe`, `payments`, `migrations`, `typescript`

#### `work.pricing_integrity`

- `work.pricing_integrity.title`: `Pricing integrity: one funnel, locked down`
- `work.pricing_integrity.summary`: `Single write service for pricing mutations, backed by database permission lockdowns, checksum manifests, and elevated CI gates.`
- `work.pricing_integrity.meta`: `reliability · leadership`
- `work.pricing_integrity.problem`: `When multiple services or paths can mutate pricing data, silent discrepancies creep in and are costly to trace.`
- `work.pricing_integrity.what_i_did`: `Led the redesign routing every pricing mutation through one service with product-partitioned change handlers, database permission lockdowns, rate-table checksum manifests, elevated CI approvals on pricing-critical modules, discrepancy alerting, and runbooks. Release-managed the rollout across many repositories.`
- `work.pricing_integrity.outcome`: `One controlled write path for pricing with defence in depth from CI review down to database permissions.`
- `work.pricing_integrity.tags`: `postgres`, `ci-cd`, `reliability`, `leadership`

#### `work.tenant_storage`

- `work.tenant_storage.title`: `Multi-tenant document storage as a PaaS foundation`
- `work.tenant_storage.summary`: `Per-tenant storage clients and folder-scoped AWS S3 credentials for shared multi-brand infrastructure.`
- `work.tenant_storage.meta`: `aws · multi-tenancy`
- `work.tenant_storage.problem`: `Running multiple partner brands on a shared platform breaks down if document storage relies on flat buckets or overly broad credentials.`
- `work.tenant_storage.what_i_did`: `Owned the storage-isolation slice of a company-wide multi-tenancy effort, implementing per-tenant clients and folder-scoped S3 credentials.`
- `work.tenant_storage.outcome`: `Clean tenant isolation at the storage layer, providing the structural unlock for later partner launches.`
- `work.tenant_storage.tags`: `aws`, `s3`, `multi-tenancy`

#### `work.partner_launches`

- `work.partner_launches.title`: `Partner launches and a claims-partner integration`
- `work.partner_launches.summary`: `Cross-repo B2B2C partner onboarding and a launch-gating external API integration led with a small team.`
- `work.partner_launches.meta`: `integrations · leadership`
- `work.partner_launches.problem`: `Onboarding new B2B2C partners spans billing products, theming, docs, feature flags, and external APIs, where any missed seam blocks a launch.`
- `work.partner_launches.what_i_did`: `Led end-to-end partner onboarding across many repositories and led a small team building an external claims-partner API integration covering member sync, bilingual support, and health checks.`
- `work.partner_launches.outcome`: `Repeatable partner onboarding across the platform and an unblocked product launch backed by a monitored external integration.`
- `work.partner_launches.tags`: `integrations`, `leadership`, `multi-tenancy`

### Frontend and design systems

#### `work.design_system`

- `work.design_system.title`: `Multi-tenant design system through a rebrand`
- `work.design_system.summary`: `Typed React component library, theme provider, Storybook, visual snapshots, and automated accessibility checks.`
- `work.design_system.meta`: `react · a11y`
- `work.design_system.problem`: `Rebranding a white-label, multi-tenant product risks visual drift and accessibility regressions when teams ship separate UI primitives.`
- `work.design_system.what_i_did`: `Core contributor to a typed component library and theme provider serving white-label tenants, adding foundational components, Storybook documentation, visual snapshots, and automated axe accessibility tests across the library and consuming apps.`
- `work.design_system.outcome`: `A shared, accessible UI foundation that carried multiple white-label tenants cleanly through a company rebrand.`
- `work.design_system.tags`: `react`, `design-systems`, `a11y`, `storybook`

### Automation

#### `work.redaction_pipeline`

- `work.redaction_pipeline.title`: `Redaction-first follow-up drafting pipeline`
- `work.redaction_pipeline.summary`: `Automated call artifacts to advisor-reviewed CRM email drafts with redaction up front and a reversible architecture.`
- `work.redaction_pipeline.meta`: `llm · security`
- `work.redaction_pipeline.problem`: `Drafting follow-up emails from calls manually takes advisor time, while sending raw transcripts straight to an LLM creates privacy and routing risks.`
- `work.redaction_pipeline.what_i_did`: `Sole implementer of a pipeline that redacts sensitive data first, summarises with an LLM, and routes typed draft email tasks into the CRM for advisor review. Wrote the security-review response and the decision memo justifying a reversible interim architecture with a stated migration path.`
- `work.redaction_pipeline.outcome`: `Faster advisor follow-ups with human review in the loop, privacy controls up front, and a clear path to evolve the system.`
- `work.redaction_pipeline.tags`: `llm`, `automation`, `security`

### Side projects

#### `side.lofi_album`

- `side.lofi_album.title`: `Lo-fi album`
- `side.lofi_album.summary`: `I also make lo-fi. This is the album.`
- `side.lofi_album.body`: `An instrumental lo-fi release available on Spotify and YouTube, with more tracks on my Spotify artist page.`
- `side.lofi_album.album_url`: `https://open.spotify.com/album/4uDZESDQhmIwc47G8Qesko`
- `side.lofi_album.artist_url`: `https://open.spotify.com/artist/4nea0DllTPwOWq3lWNZE8Q`
- `side.lofi_album.youtube_url`: `https://youtube.com/playlist?list=OLAK5uy_nOHGSScfouChxDb1TgdJb78s-gFCJEWbw`

#### `side.arduino`

- `side.arduino.title`: `Arduino and electronics`
- `side.arduino.summary`: `Small hardware experiments and garden sensors.`
- `side.arduino.body`: `Weekend electronics tinkering with Arduino boards, microcontrollers, and simple sensors for the garden. Mostly an excuse to solder things and debug outside a browser.`

#### `side.personal_site`

- `side.personal_site.title`: `nnajiabraham.com`
- `side.personal_site.summary`: `This site, rebuilt with TanStack Start, React, and TypeScript.`
- `side.personal_site.body`: `A statically prerendered personal site and MDX blog hosted on Netlify, built with zero tracking and a small motion budget.`
- `side.personal_site.repo_url`: `https://github.com/nnajiabraham`

## Writing/Blog

### Meta and index header

- `blog.meta.title`: `Writing · Abraham Nnaji`
- `blog.meta.description`: `Engineering notes, articles, and external posts by Abraham Nnaji on platforms, production agents, and developer tooling.`
- `blog.eyebrow`: `Writing`
- `blog.heading`: `Writing`
- `blog.intro`: `Notes on engineering platforms, production agents, and the Linux setup snags I documented in 2019. External posts open where they were published.`
- `blog.rss.label`: `RSS feed`
- `blog.rss.href`: `/rss.xml`
- `blog.filter.all`: `All topics`

### Tag and post chrome

- `blog.tag.heading`: `Tagged: {tag}`
- `blog.tag.back`: `All writing`
- `blog.post.back`: `All writing`
- `blog.post.toc_heading`: `On this page`
- `blog.post.updated_prefix`: `Updated`
- `blog.post.previous`: `Previous`
- `blog.post.next`: `Next`
- `blog.external.badge`: `external`
- `blog.external.hint`: `Opens on PolicyMe Engineering`

### External writing entry

#### `writing.external.policyme_cove`

- `writing.external.policyme_cove.title`: `Our finance team ships software now. Engineering builds what it runs on.`
- `writing.external.policyme_cove.description`: `How we built Cove, an internal platform where non-engineers ship apps with coding agents while engineering owns sign-in, data access, and publish checks.`
- `writing.external.policyme_cove.url`: `https://engineering.policyme.com/articles/finance-team-ships-software/`
- `writing.external.policyme_cove.publication`: `PolicyMe Engineering`
- `writing.external.policyme_cove.published_at`: `2026-10-30`
- `writing.external.policyme_cove.reading_time`: `8 min`
- `writing.external.policyme_cove.tags`: `agents`, `platform`, `security`, `mcp`
- `writing.external.policyme_cove.external`: `true`

## Contact

### Meta and page copy

- `contact.meta.title`: `Contact · Abraham Nnaji`
- `contact.meta.description`: `Get in touch with Abraham Nnaji by email, or find his work on GitHub, LinkedIn, Medium, Twitter/X, Spotify, and YouTube.`
- `contact.eyebrow`: `Contact`
- `contact.heading`: `Say hello`
- `contact.intro`: `Recruiting, a question about a post, or a soccer take. Email works best.`
- `contact.note`: `Based in BC, Canada. No contact form, just a direct inbox.`
- `contact.email.label`: `nnaji.abraham+web@gmail.com`
- `contact.email.href`: `mailto:nnaji.abraham+web@gmail.com`
- `contact.socials.heading`: `Elsewhere`
- `contact.socials.items`:
  - `GitHub` · `nnajiabraham` · `https://github.com/nnajiabraham`
  - `LinkedIn` · `in/nnajiabraham` · `https://www.linkedin.com/in/nnajiabraham`
  - `Medium` · `@nnajiabraham` · `https://medium.com/@nnajiabraham`
  - `Twitter/X` · `@nnajiabraham` · `https://twitter.com/nnajiabraham`
  - `Spotify` · `Artist page` · `https://open.spotify.com/artist/4nea0DllTPwOWq3lWNZE8Q`
  - `YouTube` · `Album playlist` · `https://youtube.com/playlist?list=OLAK5uy_nOHGSScfouChxDb1TgdJb78s-gFCJEWbw`

## 404

- `not_found.meta.title`: `404 · Abraham Nnaji`
- `not_found.eyebrow`: `404`
- `not_found.heading`: `Wrong runway.`
- `not_found.body`: `There is nothing parked at this URL. Head back to the home page and try another route.`
- `not_found.cta.label`: `Back to home`
- `not_found.cta.href`: `/`

## Posts

Migrated Medium notes from 2019 to 2021. Posts 3 to 8 can carry `series: { name: "Ubuntu dev setup, 2019", part: 1..6 }`.

### 1. `post.writing_a_linkedlist_in_golang`

- `slug`: `writing-a-linkedlist-in-golang`
- `published_at`: `2021-02-13`
- `template`: `article`
- `tags`: `go`, `data-structures`
- `title`: `Writing a linked list in Go`
- `description`: `A step-by-step walkthrough of building a singly linked list in Go from scratch, written while brushing up on pointers and core data structures.`

### 2. `post.ubuntu_ultrawide_monitor_fix`

- `slug`: `ubuntu-ultrawide-monitor-fix`
- `published_at`: `2019-02-20`
- `template`: `note`
- `tags`: `linux`, `ubuntu`
- `title`: `Fixing an ultrawide monitor resolution on Ubuntu`
- `description`: `My 2019 notes on coaxing Ubuntu and xrandr into outputting a native ultrawide resolution when the display settings refuse to list it.`
- `preface_2026`: `Note from 2026: written for X11 on older Ubuntu releases; Wayland setups handle custom modes differently.`

### 3. `post.installing_docker_on_ubuntu`

- `slug`: `installing-docker-on-ubuntu`
- `published_at`: `2019-02-14`
- `template`: `note`
- `tags`: `linux`, `ubuntu`, `docker`
- `series`: `Ubuntu dev setup, 2019` (part 1)
- `title`: `Installing Docker on Ubuntu`
- `description`: `The command sequence I kept looking up in 2019 to install Docker Engine on a fresh Ubuntu machine without tripping over older package names.`
- `preface_2026`: `Note from 2026: kept for reference, but Docker's official Ubuntu apt repository steps have changed since 2019.`

### 4. `post.install_node_npm_ubuntu_without_sudo`

- `slug`: `install-node-npm-ubuntu-without-sudo`
- `published_at`: `2019-02-14`
- `template`: `note`
- `tags`: `linux`, `ubuntu`, `node`
- `series`: `Ubuntu dev setup, 2019` (part 2)
- `title`: `Installing Node and npm on Ubuntu without sudo errors`
- `description`: `How to set up Node and npm on Ubuntu so global installs stop failing with missing write access to /usr/lib/node_modules.`
- `preface_2026`: `Note from 2026: today I would reach for nvm, fnm, or mise first, though the permission fix still explains what went wrong.`

### 5. `post.ubuntu_kvm_permission_denied_android_emulator`

- `slug`: `ubuntu-kvm-permission-denied-android-emulator`
- `published_at`: `2019-02-14`
- `template`: `note`
- `tags`: `linux`, `ubuntu`, `android`
- `series`: `Ubuntu dev setup, 2019` (part 3)
- `title`: `Fixing /dev/kvm permission denied for Android emulators on Ubuntu`
- `description`: `A quick 2019 fix for granting your Linux user access to /dev/kvm when the Android emulator refuses to boot an AVD.`

### 6. `post.install_android_studio_ubuntu`

- `slug`: `install-android-studio-ubuntu`
- `published_at`: `2019-02-14`
- `template`: `note`
- `tags`: `linux`, `ubuntu`, `android`
- `series`: `Ubuntu dev setup, 2019` (part 4)
- `title`: `Installing Android Studio on Ubuntu`
- `description`: `A short 2019 setup checklist for installing Android Studio and its required Linux dependencies on a new Ubuntu workstation.`
- `preface_2026`: `Note from 2026: written for Ubuntu 16.04 and 18.04, which are end of life; check the current Android Studio Linux docs for updated package names.`

### 7. `post.gradle_java_home_wrong_directory_ubuntu`

- `slug`: `gradle-java-home-wrong-directory-ubuntu`
- `published_at`: `2019-02-14`
- `template`: `note`
- `tags`: `linux`, `ubuntu`, `java`
- `series`: `Ubuntu dev setup, 2019` (part 5)
- `title`: `Fixing a broken JAVA_HOME path for Gradle on Ubuntu`
- `description`: `How to point JAVA_HOME at the actual JDK directory on Ubuntu when Gradle complains that it is set to the wrong path.`

### 8. `post.install_gradle_ubuntu`

- `slug`: `install-gradle-ubuntu`
- `published_at`: `2019-02-14`
- `template`: `note`
- `tags`: `linux`, `ubuntu`, `java`
- `series`: `Ubuntu dev setup, 2019` (part 6)
- `title`: `Installing Gradle on Ubuntu`
- `description`: `Quick notes from 2019 on installing the Gradle build tool on Ubuntu and wiring its binary into your shell PATH.`
- `preface_2026`: `Note from 2026: written for Ubuntu 16.04 and 18.04, which are end of life; for modern projects, SDKMAN or the Gradle wrapper is usually simpler.`

### 9. `post.vscode_permission_denied_retry_as_administrator`

- `slug`: `vscode-permission-denied-retry-as-administrator`
- `published_at`: `2019-01-28`
- `template`: `note`
- `tags`: `linux`, `vscode`
- `title`: `Fixing "permission denied" when saving files in VS Code`
- `description`: `Why VS Code asks to retry as administrator on Linux, and the file ownership fix that stops it from happening on every save.`
