import { z } from 'zod'

const isoDate = z.coerce.date()
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'kebab-case only')
const tag = z.string().regex(/^[a-z0-9-]+$/, 'lowercase kebab-case only')

export const ARTICLE_VERSION = 1
export const NOTE_VERSION = 1

const base = {
  title: z.string().min(3).max(90),
  slug,
  description: z.string().min(20).max(200),
  createdAt: isoDate,
  publishedAt: isoDate.optional(),
  updatedAt: isoDate.optional(),
  status: z.enum(['draft', 'published']).default('draft'),
  tags: z.array(tag).min(1).max(6),
  cover: z
    .object({ src: z.string().startsWith('./'), alt: z.string().min(5) })
    .optional(),
  series: z
    .object({ name: z.string(), part: z.number().int().positive() })
    .optional(),
  canonical: z.url().optional(),
}

export const postSchema = z
  .discriminatedUnion('template', [
    z.object({
      ...base,
      template: z.literal('article'),
      templateVersion: z.literal(ARTICLE_VERSION),
      toc: z.boolean().default(true),
    }),
    z.object({
      ...base,
      template: z.literal('note'),
      templateVersion: z.literal(NOTE_VERSION),
      title: base.title.max(70),
    }),
  ])
  .superRefine((p, ctx) => {
    const issue = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', message, path: [path] })
    if (p.status === 'published' && !p.publishedAt)
      issue('publishedAt', 'published posts need publishedAt')
    if (p.status === 'published' && !p.cover)
      issue('cover', 'published posts need a cover: { src, alt }')
    if (p.publishedAt && p.publishedAt < p.createdAt)
      issue('publishedAt', 'publishedAt before createdAt')
    if (p.updatedAt && p.publishedAt && p.updatedAt < p.publishedAt)
      issue('updatedAt', 'updatedAt before publishedAt')
  })

export type PostFrontmatter = z.infer<typeof postSchema>

export type Heading = { depth: 2 | 3; text: string; id: string }

/** Everything about a post that is plain data. Safe to serialise. */
export type PostMeta = {
  slug: string
  /** Site-relative canonical path, with trailing slash. */
  url: string
  title: string
  description: string
  template: 'article' | 'note'
  tags: string[]
  date: string
  dateLabel: string
  year: number
  updatedAt?: string
  updatedLabel?: string
  readingTime: number
  wordCount: number
  headings: Heading[]
  showToc: boolean
  series?: { name: string; part: number }
  canonical?: string
  isDraft: boolean
}
