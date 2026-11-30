/**
 * Resume page copy. copy.md has no resume section, so the roles carry over from the
 * previous site. `pdf` stays null until the owner supplies the file in public/.
 */
export const resume = {
  meta: {
    title: 'Resume · Abraham Nnaji',
    description:
      'Resume of Abraham Nnaji, Senior Software Engineer in BC, Canada: agent platforms on AWS Bedrock AgentCore, LLMOps, multi-tenant PaaS, and payments.',
  },
  eyebrow: 'Resume',
  heading: 'Resume',
  intro:
    'Senior Software Engineer in BC, Canada. Now: the platform production agents run on, from infrastructure to evals and tracing. Before: multi-tenant PaaS, payments, AWS.',
  pdf: null as { label: string; href: string } | null,
  pdfPending: 'A PDF version is on the way. Until then, email me and I will send one.',
  experienceHeading: 'Experience',
  experience: [
    {
      company: 'PolicyMe',
      role: 'Senior Software Engineer',
      period: 'Feb 2023 to present',
      location: 'Toronto, ON (remote)',
      highlights: [
        'Lead the org-wide agents platform on AWS Bedrock AgentCore. Wrote the rollout plan from proof of concept to multi-team production and built the 12 versioned OpenTofu module families agents deploy on: runtimes, gateways, memory, networking, and per-agent Postgres.',
        'Built the path from commit to production for agents: a starter template on FastAPI and Strands Agents with guardrail hooks on by default, CircleCI-triggered CodeBuild deploys with scoped roles, Langfuse tracing with working cost attribution, and prompt releases gated by golden-set evals.',
        'Shipped the first production platform agent, which turns static-analysis issues into fix PRs through MCP tools, and a retrieval-augmented classifier for a regulated code set using pgvector, HNSW, and candidate-only generation.',
        'Designed Cove, an internal platform where non-engineers build and publish apps with coding agents while engineering owns sign-in, data access, and publish checks.',
        'Founded the shared skills library for AI-assisted engineering, now maintained by more than eight contributors, and built the security scanner that let non-engineering teams publish AI-generated email templates safely.',
        'Before the agents work: led the migration from a legacy payment provider to Stripe with zero failed migrations at reconciliation, locked pricing behind a single write service, built multi-tenant storage for partner launches, and drove the design system and accessibility work through a rebrand.',
      ],
    },
    {
      company: 'BioRender',
      role: 'Full-Stack Software Engineer',
      period: 'Jun 2021 to Feb 2023',
      location: 'Toronto, ON (remote)',
      highlights: [
        'Redesigned the enterprise client admin panel for licensing and plan management.',
        'Migrated core applications from Heroku to AWS via CDK with zero downtime.',
        'Built observability dashboards and performance alerts to improve reliability.',
      ],
    },
    {
      company: 'Benevity',
      role: 'Full-Stack Software Engineer',
      period: 'Jun 2020 to Jun 2021',
      location: 'Victoria, BC (remote)',
      highlights: [
        'Developed PeerMatch features enabling peer-matched donations for enterprise clients.',
        'Maintained REST APIs and AWS integrations for the donations platform.',
        'Integrated monitoring tooling to uphold SLAs and operational reliability.',
      ],
    },
    {
      company: 'SkipTheDishes',
      role: 'Full-Stack Software Engineer',
      period: 'Feb 2018 to Jun 2020',
      location: 'Winnipeg, MB',
      highlights: [
        'Built real-time metrics dashboards for operations teams using Java, React, and Elasticsearch.',
        'Implemented event-driven automations that coordinated live issue response across services and support teams.',
        'Re-architected the client-facing web application with modular TypeScript, authentication failover, and CI/CD automation.',
      ],
    },
  ],
  skillsHeading: 'Skills',
  skills: [
    { label: 'Agents', value: 'AWS Bedrock AgentCore, Strands Agents, MCP, Bedrock Guardrails, RAG with pgvector' },
    { label: 'LLMOps', value: 'Langfuse tracing and prompt management, golden-set evals as release gates, token and cost attribution' },
    { label: 'Platforms', value: 'AWS, OpenTofu and Terraform, CDK, Kubernetes, Postgres, CircleCI and CodeBuild' },
    { label: 'Languages', value: 'TypeScript, Python, Go, Java' },
    { label: 'Frontend', value: 'React, design systems, accessibility' },
  ],
} as const
