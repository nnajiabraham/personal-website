import { Link } from '@tanstack/react-router'
import { WritingRow } from '@/components/WritingRow'
import type { WritingItem } from '@/content'
import { blog } from '@/content/site'

/** Writing rows grouped under year headings, newest first. */
export function WritingList({ items }: { items: WritingItem[] }) {
  const years = [...new Set(items.map((item) => item.date.slice(0, 4)))]
  return (
    <div className="years">
      {years.map((year) => (
        <section key={year} aria-labelledby={`year-${year}`}>
          <h2 className="mono year" id={`year-${year}`}>
            {year}
          </h2>
          <ul className="entries">
            {items
              .filter((item) => item.date.startsWith(year))
              .map((item) => (
                <li className="entry" key={item.id}>
                  <WritingRow item={item} />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** Topic filter row. Each chip is a link to a prerendered tag page. */
export function TagChips({
  tags,
  current,
}: {
  tags: { tag: string; count: number }[]
  current?: string
}) {
  return (
    <nav className="chips" aria-label="Topics">
      <Link className="chip" to="/blog/" aria-current={current ? undefined : 'page'}>
        {blog.filterAll}
      </Link>
      {tags.map(({ tag, count }) => (
        <Link
          className="chip"
          key={tag}
          to="/blog/tags/$tag/"
          params={{ tag }}
          aria-current={tag === current ? 'page' : undefined}
        >
          {tag} <span className="n">{count}</span>
        </Link>
      ))}
    </nav>
  )
}
