/**
 * Resume page copy. copy.md has no resume section, so the roles carry over from the
 * previous site. `pdf` stays null until the owner supplies the file in public/.
 */
export const resume = {
  meta: {
    title: 'Resume · Abraham Nnaji',
    description:
      'Resume of Abraham Nnaji, Senior Software Engineer in BC, Canada: engineering platforms, multi-tenant PaaS, payments, and AWS.',
  },
  eyebrow: 'Resume',
  heading: 'Resume',
  intro:
    'Senior Software Engineer in BC, Canada. Now: engineering platforms for production agents. Before: multi-tenant PaaS, payments, AWS.',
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
        'Building engineering platforms that power production agents and improve developer workflows: shared cloud infrastructure, shipping pipelines with eval gates, and tracing.',
        'Owned the investigation, architecture, and implementation of the migration from a legacy payment provider to Stripe, with zero failed migrations at final reconciliation.',
        'Re-architected pricing and storage into secure multi-tenant systems that power B2B2C partner launches.',
        'Led accessibility, design system, and developer experience work that improved velocity and onboarding across teams.',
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
    { label: 'Platforms', value: 'AWS, OpenTofu and Terraform, CDK, Postgres, CI/CD' },
    { label: 'Agents', value: 'Eval harnesses, prompt promotion, tracing, retrieval' },
    { label: 'Languages', value: 'TypeScript, Python, Go, Java' },
    { label: 'Frontend', value: 'React, design systems, accessibility' },
  ],
} as const
