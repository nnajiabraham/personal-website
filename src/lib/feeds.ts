import { getPosts, getTags } from '@/content'
import { about, blog, contact, home, projects, site } from '@/content/site'
import { resume } from '@/content/resume'
import { absoluteUrl } from './seo'

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const staticPages = [
  { path: '/', ...home.meta },
  { path: '/about/', ...about.meta },
  { path: '/blog/', ...blog.meta },
  { path: '/projects/', ...projects.meta },
  { path: '/resume/', ...resume.meta },
  { path: '/contact/', ...contact.meta },
]

export function renderRss() {
  const items = getPosts().map((post) => {
    const url = absoluteUrl(post.url)
    const body = `<p>${escapeXml(post.description)}</p><p><a href="${url}">Read on the site</a></p>`
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
      <content:encoded><![CDATA[${body}]]></content:encoded>
${post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join('\n')}
    </item>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${absoluteUrl('/')}</link>
    <description>${escapeXml(blog.meta.description)}</description>
    <language>en</language>
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`
}

export function renderSitemap() {
  const posts = getPosts()
  const newest = posts[0]?.updatedAt ?? posts[0]?.date
  const urls = [
    ...staticPages.map((page) => ({ path: page.path, lastmod: undefined as string | undefined })),
    ...posts.map((post) => ({ path: post.url, lastmod: post.updatedAt ?? post.date })),
    ...getTags().map(({ tag }) => ({ path: `/blog/tags/${tag}/`, lastmod: newest })),
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, lastmod }) =>
      `  <url><loc>${absoluteUrl(path)}</loc>${lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : ''}</url>`,
  )
  .join('\n')}
</urlset>
`
}

export const renderRobots = () =>
  `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`

export function renderLlms() {
  const pages = staticPages.map(
    (page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`,
  )
  const posts = getPosts().map(
    (post) =>
      `- [${post.title}](${absoluteUrl(post.url)}): ${post.description} (${post.date.slice(0, 10)})`,
  )
  return `# ${site.name}

> ${home.meta.description}

## Pages

${pages.join('\n')}

## Posts

${posts.join('\n')}
`
}
