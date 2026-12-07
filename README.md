# nnajiabraham.com

Personal site of Abraham Nnaji: writing, work, resume and contact. Built with TanStack Start (React 19), Vite 8, Tailwind v4 tokens, MDX and pnpm. Every page is prerendered to static HTML and hosted on Netlify.

## Requirements

- Node 22.12 or newer
- pnpm 12 (`corepack enable`, or pass `PNPM="npx -y pnpm@12"` to `make`)

## Commands

| Command | What it does |
| --- | --- |
| `make install` | Install dependencies from the lockfile |
| `make dev` | Start the dev server. Drafts show with a banner |
| `make build` | Build and prerender into `dist/client` |
| `make preview` | Serve the build locally |
| `make lint` | ESLint |
| `make check` | Lint, typecheck, validate content, build, and the em dash check |
| `make resume-pdf` | Reprint the resume PDF from `/resume/` after editing `src/content/resume.ts`. Needs Chrome |
| `make audit` | Size, axe and Lighthouse audits against the current build. Run `make check` first |
| `make validate-content` | Validate every post, template and fixture |
| `make new-post TEMPLATE=article SLUG=my-post` | Create a draft post. Templates: `article`, `note` |
| `make deploy-status` | Netlify site status |

## Audits

`.github/workflows/ci.yml` runs on every pull request and on `master`. It runs `make check`, then `make audit-size`, `make audit-axe` and `make audit-lighthouse`. Lighthouse reports are uploaded as the `lighthouse-reports` artifact.

- **Size.** `scripts/check-size.mjs` sums the gzipped size of every `/assets/*.js` that `dist/client/index.html` references. The budget is 135 KiB. The plan's target is 130 KiB.
- **axe.** `scripts/check-axe.mjs` loads every prerendered `index.html` and `404.html` in Chromium. Any violation fails.
- **Lighthouse.** `lighthouserc.json` audits Home and `/blog/install-gradle-ubuntu/` on the mobile profile. Accessibility and best practices must be 100. Performance and SEO only warn below 0.95 until a baseline is agreed.

Locally, run `make check`, then `make audit`. The first axe run needs `pnpm exec playwright install chromium`. Lighthouse needs Chrome.

## Writing a post

1. `make new-post TEMPLATE=note SLUG=my-post`
2. Write in `content/blog/my-post/index.mdx`. Put `cover.png` and any images in the same folder.
3. Set `status: published` and `publishedAt`. A published post needs a cover.
4. `make check`

Drafts and future-dated posts are never built.

## Changing copy

All page copy is in `src/content/site.ts`. Work entries are in `src/content/work.ts`, external writing in `src/content/writing.ts`, the resume in `src/content/resume.ts`.

## Deploying

Netlify runs `vite build` and publishes `dist/client` (see `netlify.toml`). Production deploys from `master`; pull requests get deploy previews.

## More

- `docs/2026-09-site-redesign/guides/tanstack-start-project-guide.md`: how the project is put together
- `docs/2026-09-site-redesign/plan.md`: goals, decisions and what was cut
