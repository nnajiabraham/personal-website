/**
 * make new-post TEMPLATE=article SLUG=my-post
 * Copies a template into content/blog/<slug>/index.mdx with valid draft frontmatter.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BLOG_DIR, scanPosts } from '../plugins/content-index.ts'

export const TEMPLATES_DIR = 'content/templates'
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const templateNames = () =>
  fs
    .readdirSync(TEMPLATES_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''))

export function fillTemplate(template: string, slug: string) {
  const words = slug.split('-').join(' ')
  const values: Record<string, string> = {
    slug,
    title: words.charAt(0).toUpperCase() + words.slice(1),
    today: new Date().toISOString().slice(0, 10),
  }
  return fs
    .readFileSync(path.join(TEMPLATES_DIR, `${template}.mdx`), 'utf8')
    .replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match)
}

function main() {
  const [template, slug] = process.argv.slice(2)
  const fail = (message: string): never => {
    console.error(`new-post: ${message}`)
    process.exit(1)
  }
  if (!template || !templateNames().includes(template))
    fail(`TEMPLATE must be one of: ${templateNames().join(', ')}`)
  if (!slug || !SLUG.test(slug)) fail('SLUG must be kebab-case, for example SLUG=my-first-post')
  const dir = path.join(BLOG_DIR, slug!)
  if (fs.existsSync(dir)) fail(`${dir} already exists`)

  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, 'index.mdx')
  fs.writeFileSync(file, fillTemplate(template!, slug!))

  const { errors } = scanPosts({ dirs: [BLOG_DIR], mode: 'dev', missingCover: 'omit' })
  const mine = errors.filter((error) => error.startsWith(file))
  if (mine.length)
    fail(`the ${template} template produced an invalid post:\n  ${mine.join('\n  ')}`)
  console.log(`Created ${file}\nAdd ${dir}/cover.png before setting status: published.`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
