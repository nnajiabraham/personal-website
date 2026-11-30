import type { Post } from '@/content'
import { SITE_URL, site, socials } from '@/content/site'
import headshot from '@/assets/headshot-bw.jpg?w=640&format=jpg'

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString()

type PageHead = {
  title: string
  description: string
  /** Site-relative canonical path, or an absolute URL when another site is canonical. */
  path: string
  image?: string
  type?: 'website' | 'article'
  jsonLd?: Record<string, unknown>
  noindex?: boolean
}

export function pageHead({
  title,
  description,
  path,
  image = '/og-default.png',
  type = 'website',
  jsonLd,
  noindex,
}: PageHead) {
  const url = absoluteUrl(path)
  const imageUrl = absoluteUrl(image)
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: url },
      { property: 'og:image', content: imageUrl },
      { property: 'og:site_name', content: site.name },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
      ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: jsonLd ? [{ type: 'application/ld+json', children: JSON.stringify(jsonLd) }] : [],
  }
}

const person = {
  '@type': 'Person',
  name: site.name,
  url: SITE_URL,
}

export function postHead(post: Post) {
  const url = post.canonical ?? post.url
  return pageHead({
    title: `${post.title} · ${site.name}`,
    description: post.description,
    path: url,
    image: post.cover?.og,
    type: 'article',
    noindex: post.isDraft,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updatedAt ?? post.date,
      url: absoluteUrl(url),
      mainEntityOfPage: absoluteUrl(url),
      image: post.cover ? absoluteUrl(post.cover.og) : undefined,
      keywords: post.tags.join(', '),
      author: person,
    },
  })
}

export const personJsonLd = {
  '@context': 'https://schema.org',
  ...person,
  jobTitle: site.titleRole,
  address: { '@type': 'PostalAddress', addressRegion: 'BC', addressCountry: 'CA' },
  image: absoluteUrl(headshot),
  sameAs: socials.map((social) => social.url),
}
