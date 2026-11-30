# TanStack Start project guide

How nnajiabraham.com uses TanStack Start. Read `../plan.md` and `../blog-architecture.md` for the reasons behind the design. This guide describes what was built and verified.

## Layout

```
content/blog/<slug>/index.mdx   posts, with cover.png and other images beside them
content/templates/              generator sources and fixtures, never published
plugins/content-index.ts        scans posts, validates, emits virtual:blog-index and the prerender list
plugins/mdx-options.ts          the remark and rehype chain, shared by Vite and validate-content
plugins/rehype-images.ts        width, height and WebP for co-located images
scripts/                        new-post, validate-content, make-images
src/routes/                     file routes; __root.tsx is the document shell and layout
src/content/                    site.ts (all page copy), work.ts, writing.ts, resume.ts, schema.ts, index.ts
src/components/                 Nav, Footer, Contour, home/Finder, home/Wave, blog/*
src/styles/app.css              tokens and every style
```

## Routes

| File | URL | Notes |
| --- | --- | --- |
| `index.tsx` | `/` | hero, waveform, the mixed index |
| `about.tsx`, `projects.tsx`, `resume.tsx`, `contact.tsx` | same names | copy from `src/content/` |
| `blog.index.tsx` | `/blog` | year-grouped list, posts and external entries |
| `blog.$slug.tsx` | `/blog/<slug>` | `$slug` is a path parameter |
| `blog.tags.$tag.tsx` | `/blog/tags/<tag>` | |
| `rss[.]xml.ts`, `sitemap[.]xml.ts`, `robots[.]txt.ts`, `llms[.]txt.ts` | `/rss.xml` and so on | server routes; `[.]` escapes the dot |
| `404.tsx` | `/404`, written to `404.html` | see Gotchas |

Every route defines `head()` through `pageHead()` in `src/lib/seo.ts`, which returns the title, description, Open Graph and Twitter tags, the canonical link and optional JSON-LD. The root route adds the charset, viewport, stylesheet, font preloads, favicon and the RSS link.

## Prerendering

`vite.config.ts` passes `prerender: { enabled: true, crawlLinks: true, failOnError: true, autoSubfolderIndex: true }` and `pages: prerenderPages()`. `prerenderPages()` lists every static page, every published slug, every tag, the four feeds and `/404`, using the same scan that builds the index. Nothing depends on a link being crawled. Start's built-in sitemap is off because `/sitemap.xml` is our own route.

After `vite build`, `dist/client` holds one `index.html` per page plus `404.html`, `rss.xml`, `sitemap.xml`, `robots.txt` and `llms.txt`. The Netlify plugin writes the server function to `.netlify/v1/functions/server.mjs`.

## Content index and MDX

`virtual:blog-index` exports `posts`: plain metadata plus a `load()` thunk and the cover images. Only `src/content/index.ts` may import it; ESLint enforces that. Each `load()` is a dynamic import, so each post body is its own chunk and a draft has no chunk at all.

The post route's loader only checks that the slug exists. It returns nothing, because loader data is serialised into the HTML and the post would ship twice. The body renders through `React.lazy` inside `Suspense`; prerender waits for it, so the HTML contains the full post.

Posts get these components without importing them: `Callout`, `YouTube`, `Figure`. Markdown images, code blocks and tables are mapped in `src/components/blog/Prose.tsx`. To add an embed, create the component under `src/components/blog/`, add it to that map, and use it in `content/templates/fixtures/everything/index.mdx`.

Images:

- Frontmatter `cover: { src: './cover.png', alt }` is required for a published post. The plugin imports it three ways through `vite-imagetools`: a WebP `picture` at 800, 1280 and 1760 wide for the hero, a 352 wide WebP thumbnail, and a 1200 wide JPEG for `og:image`.
- `![alt](./file.png)` gets `width`, `height` and a WebP re-encode. `![alt](./file.png "Caption")` renders a figure with a caption.

Missing `cover.png`: `vite dev` warns and renders the post without a cover. `vite build` fails and names the file. Set `CONTENT_ALLOW_MISSING_COVERS=1` to build anyway.

Fixtures: `CONTENT_FIXTURES=1 vite build` adds `content/templates/fixtures/*` to the index, so the pipeline can be verified without real posts. A normal build never includes them.

## Copy

All page copy is in `src/content/site.ts`, keyed by the slots in `../copy.md`. Work entries are in `work.ts`, external writing in `writing.ts`, the resume in `resume.ts`. Components contain no copy.

## Tokens and styles

`src/styles/app.css` is a port of `../mockups/variants/keys/style.css`. Colour, font and type-size tokens sit in `@theme static`, so they are plain CSS variables and Tailwind utilities at once. Tailwind's preflight is not imported, because the mockup's own base rules are the reset. Code colours come from `--shiki-*` variables that point at the same tokens.

## Motion

- `Contour` (root layout): the page background. Fixed canvas, about 30 frames a second, pointer hill on fine pointers.
- `Wave` (home): the line under the intro. It swells near the pointer and livens when the album player loads, through the `album:play` document event.
- Both draw one still frame under `prefers-reduced-motion: reduce` and stop while the tab is hidden or the element is off screen.

## Adding a server function or server route later

Add `server: { handlers: { GET } }` to a route file, or use `createServerFn`. No config changes. On Netlify the request reaches the existing server function; a prerendered path never does.

## Commands

`make dev`, `make build`, `make preview`, `make lint`, `make check`, `make validate-content`, `make new-post TEMPLATE=article SLUG=my-post`, `make deploy-status`. The Makefile calls `pnpm`; without it, run `make PNPM="npx -y pnpm@12" <target>`.

## Gotchas found during the build

- Prerender rejects any non-200 response, so the root `notFoundComponent` cannot be prerendered directly. `src/routes/404.tsx` renders the same component with a 200 and is written to `/404.html`.
- Loader data must be serialisable. A post object carries a `load` function, so routes read posts from `@/content` in the component and in `head()`.
- The `react-hooks/static-components` lint rule rejects creating a `React.lazy` component during render. The lazy bodies are built once at module load in `blog.$slug.tsx`.
- pnpm 12 blocks dependency build scripts and very new releases by default. `pnpm-workspace.yaml` allows `esbuild` and `sharp` to build and lists the pinned TanStack versions under `minimumReleaseAgeExclude`.
- Router links have no trailing slash (`/about`). Canonical URLs, the sitemap and RSS use the trailing slash that matches the prerendered `about/index.html`.
