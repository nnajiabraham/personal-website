import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { getAdjacentPosts, getSeriesPosts, type Post, type PostCover } from '@/content'
import { blog, home } from '@/content/site'
import { Toc } from './Toc'

function CoverHero({ cover }: { cover: PostCover }) {
  const { hero } = cover
  return (
    <figure className="post-cover">
      <picture>
        {Object.entries(hero.sources).map(([format, srcSet]) => (
          <source
            key={format}
            type={`image/${format}`}
            srcSet={srcSet}
            sizes="(max-width: 72rem) 100vw, 68rem"
          />
        ))}
        <img
          src={hero.img.src}
          width={hero.img.w}
          height={hero.img.h}
          alt={cover.alt}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
    </figure>
  )
}

function Series({ post }: { post: Post }) {
  if (!post.series) return null
  const parts = getSeriesPosts(post.series.name)
  return (
    <aside className="series" aria-label={`Series: ${post.series.name}`}>
      <p className="mono">
        {post.series.name} ·{' '}
        {blog.post.seriesPart
          .replace('{part}', String(post.series.part))
          .replace('{total}', String(parts.length))}
      </p>
      <ol>
        {parts.map((part) => (
          <li key={part.slug} value={part.series!.part}>
            {part.slug === post.slug ? (
              <span aria-current="page">{part.title}</span>
            ) : (
              <Link className="link" to="/blog/$slug/" params={{ slug: part.slug }}>
                {part.title}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </aside>
  )
}

function Pager({ slug }: { slug: string }) {
  const { previous, next } = getAdjacentPosts(slug)
  if (!previous && !next) return null
  return (
    <nav className="sheet pager" aria-label="Adjacent posts">
      {previous ? (
        <Link to="/blog/$slug/" params={{ slug: previous.slug }}>
          <span className="mono">
            <span className="arrow arrow--back" aria-hidden="true">
              ←
            </span>{' '}
            {blog.post.previous}
          </span>
          <span>{previous.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link className="next" to="/blog/$slug/" params={{ slug: next.slug }}>
          <span className="mono">
            {blog.post.next}{' '}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </span>
          <span>{next.title}</span>
        </Link>
      )}
    </nav>
  )
}

/** Shared post page. `article` shows the lede and TOC; `note` is a single quieter column. */
export function PostLayout({ post, children }: { post: Post; children: ReactNode }) {
  const isArticle = post.template === 'article'
  const kindLabel = isArticle ? home.index.kind.post : home.index.kind.note
  return (
    <article className={`wrap wrap--wide post post--${post.template}`}>
      <header className="sheet article-head">
        <div className="top">
          <Link className="mono link back" to="/blog/">
            <span className="arrow arrow--back" aria-hidden="true">
              ←
            </span>{' '}
            {blog.post.back}
          </Link>
          <p className="mono">
            {kindLabel}
            {post.series && ` · ${post.series.name}, part ${post.series.part}`}
          </p>
        </div>
        {post.isDraft && <p className="draft-banner">{blog.post.draft}</p>}
        <h1>{post.title}</h1>
        {isArticle && <p className="lede">{post.description}</p>}
        <p className="post-meta">
          <span>
            <time dateTime={post.date}>{post.dateLabel}</time>
          </span>
          {post.updatedAt && (
            <span>
              {blog.post.updatedPrefix.toLowerCase()}{' '}
              <time dateTime={post.updatedAt}>{post.updatedLabel}</time>
            </span>
          )}
          <span>
            {post.readingTime} min · {post.wordCount.toLocaleString('en-US')} words
          </span>
          <span className="tags">
            {post.tags.map((tag) => (
              <Link className="tag" key={tag} to="/blog/tags/$tag/" params={{ tag }}>
                {tag}
              </Link>
            ))}
          </span>
        </p>
      </header>

      {post.cover && <CoverHero cover={post.cover} />}

      <div className={post.showToc ? 'article-body' : 'article-body article-body--single'}>
        <div className="sheet prose">
          <Series post={post} />
          {children}
        </div>
        {post.showToc && <Toc headings={post.headings} />}
      </div>

      <Pager slug={post.slug} />
    </article>
  )
}
