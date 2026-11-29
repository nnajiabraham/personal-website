/** Writing published on other sites. These link out; they are not MDX posts. */

export type ExternalWriting = {
  id: string
  kind: 'post' | 'talk'
  title: string
  description: string
  url: string
  publication: string
  /** ISO date. */
  publishedAt: string
  dateLabel: string
  readingTime: string
  tags: string[]
}

export const externalWriting: ExternalWriting[] = [
  {
    id: 'policyme-cove',
    kind: 'post',
    title: 'Our finance team ships software now. Engineering builds what it runs on.',
    description:
      'How we built Cove, an internal platform where non-engineers ship apps with coding agents while engineering owns sign-in, data access, and publish checks.',
    url: 'https://engineering.policyme.com/articles/finance-team-ships-software/',
    publication: 'PolicyMe Engineering',
    publishedAt: '2026-10-30',
    dateLabel: '30 Oct 2026',
    readingTime: '8 min',
    tags: ['agents', 'platform', 'security', 'mcp'],
  },
]
