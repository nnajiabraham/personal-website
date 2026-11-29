import type { Options } from '@mdx-js/rollup'
import rehypeMdxImportMedia from 'rehype-mdx-import-media'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import { createCssVariablesTheme } from 'shiki/core'
import { rehypeImages } from './rehype-images.ts'

/** Token colours resolve to the `--shiki-*` variables in src/styles/app.css, so code follows the design tokens. */
const theme = createCssVariablesTheme({
  name: 'warm-paper',
  variablePrefix: '--shiki-',
  fontStyle: true,
})

/** Shared by vite.config.ts and scripts/validate-content.ts so both compile posts the same way. */
export const mdxOptions: Options = {
  remarkPlugins: [remarkFrontmatter, remarkGfm],
  rehypePlugins: [
    rehypeSlug,
    rehypeImages,
    rehypeMdxImportMedia,
    [rehypePrettyCode, { theme, keepBackground: false, defaultLang: 'text' }],
  ],
}
