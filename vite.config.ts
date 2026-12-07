import mdx from '@mdx-js/rollup'
import netlify from '@netlify/vite-plugin-tanstack-start'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'
import { contentIndex, prerenderPages } from './plugins/content-index.ts'
import { mdxOptions } from './plugins/mdx-options.ts'

export default defineConfig({
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  plugins: [
    // MDX runs first so the React plugin sees plain JSX.
    { enforce: 'pre', ...mdx(mdxOptions) },
    imagetools(),
    contentIndex(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        autoSubfolderIndex: true,
        // Files in public/ (the resume PDF) are copied as is; crawling them breaks the prerender fetch.
        filter: (page) => !/\.(pdf|png|svg|jpe?g|webp)$/.test(page.path),
      },
      // Every static page, published slug, tag page, feed and /404, from the same scan the index uses.
      pages: prerenderPages(),
      // Our own /sitemap.xml route is the single source.
      sitemap: { enabled: false },
    }),
    viteReact(),
    tailwindcss(),
    netlify(),
  ],
})
