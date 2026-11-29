import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import GithubSlugger from 'github-slugger'
import type { Plugin } from 'vite'
import {
  postSchema,
  type Heading,
  type PostFrontmatter,
  type PostMeta,
} from '../src/content/schema.ts'

export const BLOG_DIR = 'content/blog'
export const FIXTURES_DIR = 'content/templates/fixtures'

export type ScannedPost = {
  meta: PostMeta
  frontmatter: PostFrontmatter
  /** Project-relative folder, posix separators. */
  dir: string
  file: string
  body: string
}

export type ScanResult = { posts: ScannedPost[]; errors: string[]; warnings: string[] }

type ScanOptions = {
  root?: string
  dirs: string[]
  /** `build` drops drafts and future-dated posts. `dev` keeps them, flagged. */
  mode: 'build' | 'dev'
  /** `omit` renders the post without its cover and warns. `error` fails the scan. */
  missingCover: 'error' | 'omit'
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const FENCE = /^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm

function plainText(inline: string) {
  return inline
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .trim()
}

function headingsOf(body: string): Heading[] {
  const slugger = new GithubSlugger()
  const headings: Heading[] = []
  for (const line of body.replace(FENCE, '').split('\n')) {
    const match = /^(#{1,6})\s+(.+?)\s*#*$/.exec(line)
    if (!match) continue
    const text = plainText(match[2]!)
    // Slug every heading so duplicate counters stay in step with rehype-slug.
    const id = slugger.slug(text)
    const depth = match[1]!.length
    if (depth === 2 || depth === 3) headings.push({ depth, text, id })
  }
  return headings
}

function wordCountOf(body: string) {
  const prose = body
    .replace(FENCE, '')
    .replace(/^(import|export)\s.*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
  return prose.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}

export function scanPosts({
  root = process.cwd(),
  dirs,
  mode,
  missingCover,
}: ScanOptions): ScanResult {
  const posts: ScannedPost[] = []
  const errors: string[] = []
  const warnings: string[] = []
  const now = new Date()

  for (const dir of dirs) {
    const abs = path.resolve(root, dir)
    if (!fs.existsSync(abs)) continue
    for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const postDir = `${dir}/${entry.name}`
      const file = `${postDir}/index.mdx`
      const absFile = path.resolve(root, file)
      if (!fs.existsSync(absFile)) {
        warnings.push(`${postDir}: no index.mdx, skipped`)
        continue
      }
      const { data, content } = matter(fs.readFileSync(absFile, 'utf8'))
      const parsed = postSchema.safeParse(data)
      if (!parsed.success) {
        for (const issue of parsed.error.issues)
          errors.push(`${file}: ${issue.path.join('.') || '(frontmatter)'}: ${issue.message}`)
        continue
      }
      const fm = parsed.data
      if (fm.slug !== entry.name) {
        errors.push(`${file}: slug: "${fm.slug}" must equal the folder name "${entry.name}"`)
        continue
      }
      const isDraft = fm.status === 'draft' || !fm.publishedAt || fm.publishedAt > now
      if (fm.cover && !fs.existsSync(path.resolve(root, postDir, fm.cover.src))) {
        const message = `${file}: cover.src: ${fm.cover.src} does not exist in ${postDir}`
        // A draft may be written before its cover exists.
        if (missingCover === 'error' && !isDraft) {
          errors.push(message)
          continue
        }
        warnings.push(`${message}, rendering without a cover`)
        fm.cover = undefined
      }
      for (const [, target] of content.replace(FENCE, '').matchAll(/!\[[^\]]*\]\((\.[^)\s]+)/g))
        if (!fs.existsSync(path.resolve(root, postDir, target!)))
          errors.push(`${file}: image ${target} does not exist in ${postDir}`)
      for (const [, source] of content
        .replace(FENCE, '')
        .matchAll(/^import\s.*?from\s+['"]([^'"]+)['"]/gm))
        if (!source!.startsWith('@/components/blog/'))
          errors.push(`${file}: import "${source}": posts may only import from @/components/blog/*`)

      if (isDraft && mode === 'build') continue

      const date = fm.publishedAt ?? fm.createdAt
      const updated =
        fm.updatedAt && fm.updatedAt.getTime() !== date.getTime() ? fm.updatedAt : undefined
      const wordCount = wordCountOf(content)
      const headings = headingsOf(content)
      posts.push({
        dir: postDir,
        file,
        body: content,
        frontmatter: fm,
        meta: {
          slug: fm.slug,
          url: `/blog/${fm.slug}/`,
          title: fm.title,
          description: fm.description,
          template: fm.template,
          tags: fm.tags,
          date: date.toISOString(),
          dateLabel: dateFormat.format(date),
          year: date.getUTCFullYear(),
          updatedAt: updated?.toISOString(),
          updatedLabel: updated && dateFormat.format(updated),
          readingTime: Math.max(1, Math.ceil(wordCount / 200)),
          wordCount,
          headings,
          showToc: fm.template === 'article' && fm.toc && headings.some((h) => h.depth === 2),
          series: fm.series,
          canonical: fm.canonical,
          isDraft,
        },
      })
    }
  }

  const seenSlugs = new Map<string, string>()
  const seenTags = new Map<string, string>()
  for (const post of posts) {
    const clash = seenSlugs.get(post.meta.slug)
    if (clash) errors.push(`${post.file}: slug: duplicate of ${clash}`)
    seenSlugs.set(post.meta.slug, post.file)
    for (const tag of post.meta.tags) {
      const known = seenTags.get(tag.toLowerCase())
      if (known && known !== tag)
        errors.push(`${post.file}: tags: "${tag}" differs from "${known}" only by case`)
      seenTags.set(tag.toLowerCase(), tag)
    }
  }
  posts.sort((a, b) => b.meta.date.localeCompare(a.meta.date))
  return { posts, errors, warnings }
}

/** Fixtures join the index only when CONTENT_FIXTURES=1, for local verification builds. */
export function contentDirs() {
  return process.env.CONTENT_FIXTURES === '1' ? [BLOG_DIR, FIXTURES_DIR] : [BLOG_DIR]
}

/** Dev never blocks on a missing cover file. Builds do, unless CONTENT_ALLOW_MISSING_COVERS=1. */
export function missingCoverPolicy(mode: ScanOptions['mode']): ScanOptions['missingCover'] {
  return mode === 'dev' || process.env.CONTENT_ALLOW_MISSING_COVERS === '1' ? 'omit' : 'error'
}

function scanOrThrow(mode: ScanOptions['mode']) {
  const result = scanPosts({ dirs: contentDirs(), mode, missingCover: missingCoverPolicy(mode) })
  for (const warning of result.warnings) console.warn(`[content] ${warning}`)
  if (result.errors.length)
    throw new Error(`Invalid blog content:\n  ${result.errors.join('\n  ')}`)
  return result.posts
}

function tagsOf(posts: ScannedPost[]) {
  return [...new Set(posts.flatMap((post) => post.meta.tags))].sort()
}

const COVER_HERO = 'w=800;1280;1760&format=webp&as=picture'
const COVER_THUMB = 'w=352&format=webp'
const COVER_OG = 'w=1200&format=jpg'

function renderIndexModule(posts: ScannedPost[]) {
  const imports: string[] = []
  const entries = posts.map((post, i) => {
    const fields = [`...${JSON.stringify(post.meta)}`]
    const cover = post.frontmatter.cover
    if (cover) {
      const src = `/${post.dir}/${cover.src.slice(2)}`
      imports.push(
        `import hero${i} from ${JSON.stringify(`${src}?${COVER_HERO}`)}`,
        `import thumb${i} from ${JSON.stringify(`${src}?${COVER_THUMB}`)}`,
        `import og${i} from ${JSON.stringify(`${src}?${COVER_OG}`)}`,
      )
      fields.push(
        `cover: { alt: ${JSON.stringify(cover.alt)}, hero: hero${i}, thumb: thumb${i}, og: og${i} }`,
      )
    }
    fields.push(`load: () => import(${JSON.stringify(`/${post.file}`)})`)
    return `  { ${fields.join(', ')} }`
  })
  return `${imports.join('\n')}\nexport const posts = [\n${entries.join(',\n')}\n]\n`
}

const VIRTUAL_ID = 'virtual:blog-index'
const RESOLVED_ID = `\0${VIRTUAL_ID}`

export function contentIndex(): Plugin {
  let mode: ScanOptions['mode'] = 'build'
  return {
    name: 'content-index',
    configResolved(config) {
      mode = config.command === 'serve' && !config.isProduction ? 'dev' : 'build'
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id === RESOLVED_ID) return renderIndexModule(scanOrThrow(mode))
    },
    configureServer(server) {
      const watched = contentDirs().map((dir) => path.resolve(dir))
      server.watcher.add(watched)
      const refresh = (file: string) => {
        if (!watched.some((dir) => file.startsWith(dir))) return
        for (const env of Object.values(server.environments)) {
          const mod = env.moduleGraph.getModuleById(RESOLVED_ID)
          if (mod) env.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh).on('change', refresh)
    },
  }
}

export const STATIC_PATHS = ['/', '/about', '/blog', '/projects', '/resume', '/contact']
export const FEED_PATHS = ['/rss.xml', '/sitemap.xml', '/robots.txt', '/llms.txt']

/** Every URL the build must emit, from the same scan the index uses. */
export function prerenderPages() {
  const posts = scanOrThrow('build')
  return [
    ...STATIC_PATHS.map((p) => ({ path: p })),
    ...posts.map((post) => ({ path: `/blog/${post.meta.slug}` })),
    ...tagsOf(posts).map((tag) => ({ path: `/blog/tags/${tag}` })),
    ...FEED_PATHS.map((p) => ({ path: p, prerender: { enabled: true } })),
    { path: '/404', prerender: { enabled: true, outputPath: '/404.html' } },
  ]
}
