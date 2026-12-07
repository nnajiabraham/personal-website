/** Work rows on Home, in display order. First person, high level, no employer-internal names. */

export type WorkEntry = {
  id: string
  title: string
  summary: string
  /** Two short labels for the meta column. */
  meta: [string, string]
}

export const work: WorkEntry[] = [
  {
    id: 'agents-platform',
    title: 'The platform our production agents run on',
    summary:
      'I designed and built the platform we ship production agents on: infrastructure as code, on-demand environments, CI/CD, evals, and monitoring with Langfuse. A new agent now starts from a template with all of that wired in, so teams get to production much faster.',
    meta: ['current', 'platform'],
  },
  {
    id: 'code-fix-agent',
    title: 'An agent that fixes code-quality issues',
    summary:
      'I built our first production agent. It picks up open static-analysis issues, reads the code through MCP tools, and either opens a fix PR or hands the issue to a person.',
    meta: ['agent', 'mcp'],
  },
  {
    id: 'classifier-agent',
    title: 'An underwriting agent for complex life insurance cases',
    summary:
      "I built the agent in our underwriting AI copilot that turns an applicant's health history, written in their own words, into the industry-standard codes underwriters work from. That used to be slow, manual work. The agent only picks codes it pulled from the official codebook, so every suggestion can be traced, and the underwriter still makes the call.",
    meta: ['underwriting', 'rag'],
  },
  {
    id: 'payments',
    title: 'Moving live payments to Stripe',
    summary:
      'I was lead engineer designing and building a new Stripe payments service, and moving every existing subscriber onto it with no downtime. It scaled to run recurring premium payments for every brand on our multi-tenant platform.',
    meta: ['payments', 'lead'],
  },
  {
    id: 'multi-tenant',
    title: 'Multi-tenant storage for partner brands',
    summary:
      'I led the rework of our document storage into a secure multi-tenant setup. It was part of the company-wide push that let partner insurance and finance brands run on our platform.',
    meta: ['paas', 'aws'],
  },
  {
    id: 'design-system',
    title: 'A design system that survived a rebrand',
    summary:
      'I helped build the typed React component library and theming behind our white-label apps, with accessibility tests built in. It carried every brand through a full rebrand.',
    meta: ['react', 'a11y'],
  },
]
