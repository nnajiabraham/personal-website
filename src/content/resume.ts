/**
 * Resume page copy. The PDF in public/ is printed from this page (`make resume-pdf`),
 * so the two never disagree.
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
  pdf: { label: 'Download PDF', href: '/abraham-nnaji-resume.pdf' },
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
        "Shipped the first production platform agent, which turns static-analysis issues into fix PRs through MCP tools, and the agent in our underwriting AI copilot that codes applicants' health disclosures, using retrieval over pgvector and candidate-only generation.",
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
        'Moved every application from Heroku to AWS with no downtime, using AWS CDK to manage the infrastructure.',
        'Led the rewrite of the admin panel enterprise customers use to manage plans and licences.',
        'Started an observability push with dashboards and alarms that got the team using our monitoring tools for performance work.',
        'Supervised the migration of tens of thousands of records to a new data model with no downtime, then joined the new platform engineering team.',
      ],
    },
    {
      company: 'Benevity',
      role: 'Full-Stack Software Engineer',
      period: 'Jun 2020 to Jun 2021',
      location: 'Victoria, BC (remote)',
      highlights: [
        'Helped build and launch PeerMatch, which large enterprise customers used to raise peer-matched donations for charities.',
        'Built and maintained REST APIs that met enterprise SLAs, plus integrations between legacy applications and AWS services.',
        'Added monitoring dashboards and tracked down application performance issues.',
      ],
    },
    {
      company: 'SkipTheDishes',
      role: 'Full-Stack Software Engineer',
      period: 'Feb 2018 to Jun 2020',
      location: 'Winnipeg, MB',
      highlights: [
        'Built a real-time metrics service with Java, React, Elasticsearch, and Firebase that operations managers used to balance workload.',
        'Helped build the event-driven system that assigns live customer issues to support agents.',
        'Re-architected a client-facing web app into a modular TypeScript and React codebase.',
        'Built a failover sign-in system so live support kept working through outages at our identity provider.',
        'Ran cloud infrastructure with Terraform and CI/CD pipelines with Jenkins, Ansible, and Docker.',
      ],
    },
  ],
  skillsHeading: 'Skills',
  skills: [
    { label: 'Agents', value: 'AWS Bedrock AgentCore, Strands Agents, MCP, Bedrock Guardrails, RAG with pgvector' },
    { label: 'LLMOps', value: 'Langfuse tracing and prompt management, golden-set evals as release gates, token and cost attribution' },
    { label: 'Platforms', value: 'AWS, OpenTofu and Terraform, CDK, Kubernetes, Postgres, CircleCI and CodeBuild' },
    { label: 'Languages', value: 'TypeScript, Python, Go, Java' },
    { label: 'Frontend', value: 'React, React Native, design systems, accessibility' },
  ],
  certificationsHeading: 'Certifications',
  certifications: [
    { name: 'AWS Certified Developer, Associate', date: 'May 2021' },
    { name: 'AWS Certified Solutions Architect, Professional', date: 'May 2020' },
    { name: 'AWS Certified Solutions Architect, Associate', date: 'Apr 2020' },
  ],
  educationHeading: 'Education',
  education: [
    { school: 'Manitoba Institute of Trades and Technology', program: 'Power Engineering', period: '2016 to 2017' },
    { school: 'University of Manitoba', program: 'Computer Science', period: '2014 to 2016' },
  ],
} as const
