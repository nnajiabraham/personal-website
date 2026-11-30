/** Work entries, from copy.md `## Projects`. Phrased by problem shape; no employer-internal names. */

export type WorkGroupId = 'agents' | 'devx' | 'payments' | 'frontend' | 'automation'

export const workGroups: { id: WorkGroupId; label: string }[] = [
  { id: 'agents', label: 'Agents platform (current)' },
  { id: 'devx', label: 'Developer platform and infrastructure' },
  { id: 'payments', label: 'Payments and multi-tenancy' },
  { id: 'frontend', label: 'Frontend and design systems' },
  { id: 'automation', label: 'Automation' },
]

export type WorkEntry = {
  id: string
  group: WorkGroupId
  /** Shown in the Home index. */
  featured: boolean
  title: string
  summary: string
  /** Two short labels for the meta column. */
  meta: [string, string]
  problem: string
  did: string
  outcome: string
  tags: string[]
}

export const work: WorkEntry[] = [
  {
    id: 'agents-platform',
    group: 'agents',
    featured: true,
    title: 'Shared infrastructure for an org-wide agents platform',
    summary: 'Versioned infrastructure-as-code module families, on-demand environments with a TTL, and a one-repo-per-agent model.',
    meta: ['current', 'platform'],
    problem: 'Letting every team assemble its own agent runtime, networking, and databases slows shipping and creates inconsistent boundaries across production.',
    did: 'Designed and built the shared platform layer: versioned infrastructure-as-code module families (runtimes, gateways, invokers, memory, networking, managed Postgres), on-demand environments with a TTL, and a one-repo-per-agent model. Wrote the multi-milestone plan from proof-of-concept to multi-team production.',
    outcome: 'A repeatable platform layer teams deploy agents onto, backed by a phased plan from proof-of-concept to multi-team production.',
    tags: ['aws', 'opentofu', 'platform', 'agents'],
  },
  {
    id: 'agent-shipping',
    group: 'agents',
    featured: true,
    title: 'A shipping stack for agents: CI/CD, prompt promotion, evals, and tracing',
    summary: 'Scoped cloud builds, pinned prompt releases with eval gates, and starter-template tracing with working cost attribution.',
    meta: ['current', 'devx'],
    problem: 'Prompt edits can change production behaviour as much as code, yet teams often push them without version pins, automated evals, or reliable cost visibility.',
    did: 'Built a pipeline where CI orchestrates, cloud build executes, and deploy roles stay scoped. Treated prompts as releases with pinned versions, a multi-category golden eval harness, and approval gates that do not require production access. Wired tracing into the agent template and root-caused broken token and cost attribution on a streaming path.',
    outcome: 'Auditable, eval-gated agent releases and working per-run token and cost tracking out of the box.',
    tags: ['ci-cd', 'evals', 'observability', 'agents'],
  },
  {
    id: 'agent-template',
    group: 'agents',
    featured: true,
    title: 'An agent starter template with guardrails on by default',
    summary: 'FastAPI and Strands Agents on Bedrock AgentCore, an OpenTofu stack, CI, and five guardrail hooks every new agent inherits.',
    meta: ['current', 'template'],
    problem: 'Each new agent repeated the same setup work, and safety limits stayed optional because someone had to remember to add them.',
    did: 'Wrote the scaffold every new agent clones: a FastAPI and Strands Agents runtime, an OpenTofu stack for Bedrock AgentCore, CI for tests, drift, plan, image build, and deploy, architecture docs, and a prompt-release scaffold. Five guardrail hooks ship enabled: tool-call limits, model-step limits, forbidden-tool blocking, tool-result truncation, and gateway error logging.',
    outcome: 'A new agent starts with deploys, tracing, and safety limits already in place, so "we built an agent" becomes "anyone here can build one".',
    tags: ['agents', 'strands', 'agentcore', 'opentofu'],
  },
  {
    id: 'remediation-agent',
    group: 'agents',
    featured: true,
    title: 'First production agent: static-analysis fixes as pull requests',
    summary: 'A scheduler feeds open code-quality issues to an agent that reads code through MCP tools, then opens a fix PR or escalates to a person.',
    meta: ['current', 'agents'],
    problem: 'Static-analysis debt grew faster than anyone had time to fix it, and the new platform had no real workload proving its deploy patterns.',
    did: 'Designed and built it solo: a scheduled job polls for open issues and invokes an agent runtime per issue. The agent reads code through MCP tools and opens or updates fix PRs, and memory-backed routing decides whether to fix or hand the issue to a reviewer. Runs on Bedrock AgentCore with drift-gated blue/green deploys.',
    outcome: 'The first agent through the platform, used across engineering, and the workload that hardened the module, CI, and deploy patterns later agents reuse.',
    tags: ['agents', 'mcp', 'agentcore', 'python'],
  },
  {
    id: 'regulated-rag',
    group: 'agents',
    featured: true,
    title: 'Retrieval-augmented classifier for a regulated coding task',
    summary: 'Embeddings and HNSW retrieval paired with candidate-only generation and deterministic post-checks.',
    meta: ['agents', 'rag'],
    problem: 'Mapping free-text disclosures to a strict regulated code set leaves no room for a model to invent invalid codes or drift without an audit trail.',
    did: 'Primary author of a retrieval-augmented agent combining embeddings, HNSW retrieval, candidate-only generation (the model can pick from retrieved candidates, never invent), and deterministic post-checks. Hardened ingest performance, eval harnesses, and prompt auditability for production.',
    outcome: 'Production-ready classification with constrained outputs, measurable evals, and full prompt auditability.',
    tags: ['rag', 'pgvector', 'python', 'evals'],
  },
  {
    id: 'email-scanner',
    group: 'devx',
    featured: true,
    title: 'Security scanner that turned "no" into self-serve',
    summary: 'HTML scanning, sanitization, secret detection, and a CI-gated publish path for AI-assisted customer email modules.',
    meta: ['security', 'enablement'],
    problem: 'Non-engineering teams wanted to use AI design tools for customer-facing email modules, where raw generated output risks leaking secrets or shipping unsafe markup.',
    did: 'Built a scanner, sanitizer, and secret detector and placed them in front of a CI-gated publish path.',
    outcome: 'Safe self-serve publishing for non-engineering teams, later extended across tenants. The control was the thing that let the org say yes.',
    tags: ['security', 'ci-cd', 'enablement'],
  },
  {
    id: 'skills-library',
    group: 'devx',
    featured: false,
    title: 'Shared skills library for AI-assisted engineering',
    summary: 'From a personal toolkit to a shared engineering repo with selective install, lint, and CI security scanning.',
    meta: ['devx', 'ai-tooling'],
    problem: 'Useful AI-assisted coding workflows tend to stay stuck on individual laptops, while dumping everything into one repo makes adoption noisy and hard to vet.',
    did: 'Seeded the shared repository from a personal toolkit, then drove the move from all-or-nothing cloning to selective install with linting and security scanning in CI.',
    outcome: 'Grew into an org-wide library with dozens of skills and multiple contributors. Being out-contributed was the success metric.',
    tags: ['devx', 'ai-tooling', 'open-source-style'],
  },
  {
    id: 'workspace-governance',
    group: 'devx',
    featured: false,
    title: 'Access control for cloud developer workspaces',
    summary: 'Policy-driven template access, scoped cloud credentials, and egress rules for the Kubernetes workspaces engineers and agents run in.',
    meta: ['security', 'kubernetes'],
    problem: 'Cloud workspaces with open template access and unrestricted network egress are a real security surface, more so once agents run inside them.',
    did: 'Built template access control from a YAML policy mapping groups to permitted templates, rolled out scoped cloud roles and egress policies for team templates, and set up onboarding and roles. Also traced a recurring workspace disconnect to disk exhaustion on a fixed-size volume.',
    outcome: 'Workspace access follows group membership instead of convention, with every enrolled user audited.',
    tags: ['kubernetes', 'security', 'terraform', 'devx'],
  },
  {
    id: 'stripe-migration',
    group: 'payments',
    featured: true,
    title: 'Live payment-processor migration to Stripe',
    summary: 'Built the payments service and migrated thousands of live recurring subscribers with dry-run and reconcile tooling.',
    meta: ['payments', 'migrations'],
    problem: 'Moving thousands of live recurring subscribers off a previous payment processor has no safe failure mode: every customer has to keep charging accurately, exactly once.',
    did: 'Architected and mostly built the payments service (subscriptions, webhooks, customer portal), then built dry-run and reconciliation tooling plus CRM sync for support.',
    outcome: 'Completed the live migration across thousands of subscribers with zero failed migrations at final reconciliation.',
    tags: ['stripe', 'payments', 'migrations', 'typescript'],
  },
  {
    id: 'pricing-integrity',
    group: 'payments',
    featured: false,
    title: 'Pricing integrity: one funnel, locked down',
    summary: 'Single write service for pricing mutations, backed by database permission lockdowns, checksum manifests, and elevated CI gates.',
    meta: ['reliability', 'leadership'],
    problem: 'When multiple services or paths can mutate pricing data, silent discrepancies creep in and are costly to trace.',
    did: 'Led the redesign routing every pricing mutation through one service with product-partitioned change handlers, database permission lockdowns, rate-table checksum manifests, elevated CI approvals on pricing-critical modules, discrepancy alerting, and runbooks. Release-managed the rollout across many repositories.',
    outcome: 'One controlled write path for pricing with defence in depth from CI review down to database permissions.',
    tags: ['postgres', 'ci-cd', 'reliability', 'leadership'],
  },
  {
    id: 'tenant-storage',
    group: 'payments',
    featured: false,
    title: 'Multi-tenant document storage as a PaaS foundation',
    summary: 'Per-tenant storage clients and folder-scoped AWS S3 credentials for shared multi-brand infrastructure.',
    meta: ['aws', 'multi-tenancy'],
    problem: 'Running multiple partner brands on a shared platform breaks down if document storage relies on flat buckets or overly broad credentials.',
    did: 'Owned the storage-isolation slice of a company-wide multi-tenancy effort, implementing per-tenant clients and folder-scoped S3 credentials.',
    outcome: 'Clean tenant isolation at the storage layer, providing the structural unlock for later partner launches.',
    tags: ['aws', 's3', 'multi-tenancy'],
  },
  {
    id: 'partner-launches',
    group: 'payments',
    featured: false,
    title: 'Partner launches and a claims-partner integration',
    summary: 'Cross-repo B2B2C partner onboarding and a launch-gating external API integration led with a small team.',
    meta: ['integrations', 'leadership'],
    problem: 'Onboarding new B2B2C partners spans billing products, theming, docs, feature flags, and external APIs, where any missed seam blocks a launch.',
    did: 'Led end-to-end partner onboarding across many repositories and led a small team building an external claims-partner API integration covering member sync, bilingual support, and health checks.',
    outcome: 'Repeatable partner onboarding across the platform and an unblocked product launch backed by a monitored external integration.',
    tags: ['integrations', 'leadership', 'multi-tenancy'],
  },
  {
    id: 'design-system',
    group: 'frontend',
    featured: false,
    title: 'Multi-tenant design system through a rebrand',
    summary: 'Typed React component library, theme provider, Storybook, visual snapshots, and automated accessibility checks.',
    meta: ['react', 'a11y'],
    problem: 'Rebranding a white-label, multi-tenant product risks visual drift and accessibility regressions when teams ship separate UI primitives.',
    did: 'Core contributor to a typed component library and theme provider serving white-label tenants, adding foundational components, Storybook documentation, visual snapshots, and automated axe accessibility tests across the library and consuming apps.',
    outcome: 'A shared, accessible UI foundation that carried multiple white-label tenants cleanly through a company rebrand.',
    tags: ['react', 'design-systems', 'a11y', 'storybook'],
  },
  {
    id: 'redaction-pipeline',
    group: 'automation',
    featured: false,
    title: 'Redaction-first follow-up drafting pipeline',
    summary: 'Automated call artifacts to advisor-reviewed CRM email drafts with redaction up front and a reversible architecture.',
    meta: ['llm', 'security'],
    problem: 'Drafting follow-up emails from calls manually takes advisor time, while sending raw transcripts straight to an LLM creates privacy and routing risks.',
    did: 'Sole implementer of a pipeline that redacts sensitive data first, summarises with an LLM, and routes typed draft email tasks into the CRM for advisor review. Wrote the security-review response and the decision memo justifying a reversible interim architecture with a stated migration path.',
    outcome: 'Faster advisor follow-ups with human review in the loop, privacy controls up front, and a clear path to evolve the system.',
    tags: ['llm', 'automation', 'security'],
  },
  {
    id: 'workflow-gitops',
    group: 'automation',
    featured: false,
    title: 'Automation workflows reviewed like code',
    summary: 'n8n workflows in version control, promoted by pull request across three environments, with a developer guide and a local review loop.',
    meta: ['automation', 'gitops'],
    problem: 'Workflows built by clicking in a UI have no review, no promotion path, and no record of what runs in which environment.',
    did: 'Joined a shared n8n repository and standardised how teams build on it: merges promote workflows to each environment, credentials stay as stubs in git, and teams pick between a light path for standalone automations and a heavier path for anything that needs new infrastructure. Wrote the developer guide, a local Docker loop for reviewing a workflow before opening a PR, and the architecture diagrams.',
    outcome: 'Non-engineering teams keep building automations, and each one now goes through review before it runs.',
    tags: ['n8n', 'gitops', 'ci-cd', 'automation'],
  },
]

export type SideProject = {
  id: string
  title: string
  summary: string
  body: string
  links: { label: string; url: string }[]
}

export const sideProjectsHeading = 'Side projects'

export const sideProjects: SideProject[] = [
  {
    id: 'lofi-album',
    title: 'Lo-fi album',
    summary: 'I also make lo-fi. This is the album.',
    body: 'An instrumental lo-fi release available on Spotify and YouTube, with more tracks on my Spotify artist page.',
    links: [{ label: 'Spotify album', url: 'https://open.spotify.com/album/4uDZESDQhmIwc47G8Qesko' }, { label: 'Spotify artist page', url: 'https://open.spotify.com/artist/4nea0DllTPwOWq3lWNZE8Q' }, { label: 'YouTube playlist', url: 'https://youtube.com/playlist?list=OLAK5uy_nOHGSScfouChxDb1TgdJb78s-gFCJEWbw' }],
  },
  {
    id: 'arduino',
    title: 'Arduino and electronics',
    summary: 'Small hardware experiments and garden sensors.',
    body: 'Weekend electronics tinkering with Arduino boards, microcontrollers, and simple sensors for the garden. Mostly an excuse to solder things and debug outside a browser.',
    links: [],
  },
  {
    id: 'personal-site',
    title: 'nnajiabraham.com',
    summary: 'This site, rebuilt with TanStack Start, React, and TypeScript.',
    body: 'A statically prerendered personal site and MDX blog hosted on Netlify, built with zero tracking and a small motion budget.',
    links: [{ label: 'GitHub', url: 'https://github.com/nnajiabraham' }],
  },
]
