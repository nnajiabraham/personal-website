/**
 * make validate-content
 * Checks every post, both templates and the fixture without running a full build.
 * Exits non-zero and lists every problem with its file.
 */
import fs from 'node:fs'
import path from 'node:path'
import { compile } from '@mdx-js/mdx'
import { BLOG_DIR, FIXTURES_DIR, missingCoverPolicy, scanPosts } from '../plugins/content-index.ts'
import { mdxOptions } from '../plugins/mdx-options.ts'
import { fillTemplate, templateNames, TEMPLATES_DIR } from './new-post.ts'

const errors: string[] = []

const scan = scanPosts({
  dirs: [BLOG_DIR, FIXTURES_DIR],
  mode: 'dev',
  missingCover: missingCoverPolicy('build'),
})
errors.push(...scan.errors)
for (const warning of scan.warnings) console.warn(`warning: ${warning}`)

// A filled-in template must be a valid draft, so the generator can never write an invalid post.
for (const name of templateNames()) {
  const slug = `template-check-${name}`
  const root = fs.mkdtempSync(
    path.join(fs.realpathSync(process.env.TMPDIR ?? '/tmp'), 'validate-content-'),
  )
  fs.mkdirSync(path.join(root, slug))
  fs.writeFileSync(path.join(root, slug, 'index.mdx'), fillTemplate(name, slug))
  const result = scanPosts({ root, dirs: ['.'], mode: 'dev', missingCover: 'omit' })
  errors.push(...result.errors.map((error) => `${TEMPLATES_DIR}/${name}.mdx: ${error}`))
  fs.rmSync(root, { recursive: true })
}

for (const post of scan.posts) {
  const source = fs.readFileSync(post.file, 'utf8')
  // U+2014 is banned from site copy (plan D16).
  source.split('\n').forEach((line, i) => {
    if (line.includes('—'))
      errors.push(`${post.file}:${i + 1}: em dash (U+2014) is not allowed in copy`)
  })
  try {
    await compile({ value: source, path: path.resolve(post.file) }, mdxOptions)
  } catch (error) {
    errors.push(`${post.file}: MDX does not compile: ${(error as Error).message}`)
  }
}

if (errors.length) {
  console.error(`validate-content: ${errors.length} problem(s)\n  ${errors.join('\n  ')}`)
  process.exit(1)
}
console.log(
  `validate-content: ${scan.posts.length} posts and ${templateNames().length} templates are valid`,
)
