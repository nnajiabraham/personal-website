import { Link } from '@tanstack/react-router'
import type { WritingItem } from '@/content'
import { blog, home } from '@/content/site'
import { Glyph } from './Glyph'
import { Highlight } from './Highlight'

const NO_TOKENS: readonly string[] = []

/**
 * One writing row, shared by the Home index and the blog lists.
 * Posts link into the site. External entries open where they were published and say so.
 */
export function WritingRow({
  item,
  tokens = NO_TOKENS,
}: {
  item: WritingItem
  tokens?: readonly string[]
}) {
  const { kind } = home.index
  if (item.source === 'external') {
    const { entry } = item
    return (
      <a className="row row--external" href={entry.url} target="_blank" rel="noopener">
        <span className="kind">{blog.external.badge}</span>
        <span className="main">
          <span className="t">
            <Highlight text={entry.title} tokens={tokens} />
          </span>
          <span className="d">
            <Highlight text={entry.description} tokens={tokens} />
          </span>
          <span className="ext-hint">
            {blog.external.hint.replace('{publication}', entry.publication)}
          </span>
        </span>
        <span className="meta">
          <time dateTime={entry.publishedAt}>{entry.publishedAt}</time>
          <span>{entry.readingTime}</span>
        </span>
        <Glyph kind="external" />
      </a>
    )
  }
  const { post } = item
  return (
    <Link
      className={post.cover ? 'row row--thumb' : 'row'}
      to="/blog/$slug/"
      params={{ slug: post.slug }}
    >
      <span className="kind">{post.template === 'note' ? kind.note : kind.post}</span>
      <span className="main">
        <span className="t">
          <Highlight text={post.title} tokens={tokens} />
        </span>
        <span className="d">
          <Highlight text={post.description} tokens={tokens} />
        </span>
      </span>
      <span className="meta">
        {post.cover && (
          <img
            className="row-thumb"
            src={post.cover.thumb}
            alt=""
            width={176}
            height={80}
            loading="lazy"
            decoding="async"
          />
        )}
        <time dateTime={post.date}>{post.date.slice(0, 10)}</time>
        <span>{post.readingTime} min</span>
      </span>
      <Glyph kind="arrow" />
    </Link>
  )
}
