import { useEffect, useRef, useState } from 'react'
import { blog } from '@/content/site'
import type { Heading } from '@/content/schema'

/** Table of contents with a sliding bar on the section being read (M11). */
export function Toc({ headings }: { headings: Heading[] }) {
  const sections = headings.filter((heading) => heading.depth === 2)
  const [active, setActive] = useState(sections[0]?.id)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-15% 0px -75% 0px' },
    )
    for (const { id } of sections) {
      const heading = document.getElementById(id)
      if (heading) observer.observe(heading)
    }
    return () => observer.disconnect()
  }, [sections])

  useEffect(() => {
    const list = listRef.current
    const bar = list?.querySelector<HTMLElement>('.toc-bar')
    const link = list?.querySelector<HTMLElement>('a[aria-current="location"]')
    if (!bar || !link) return
    bar.style.transform = `translateY(${link.offsetTop}px)`
    bar.style.height = `${link.offsetHeight}px`
  }, [active])

  return (
    <nav className="sheet toc" aria-label={blog.post.tocHeading}>
      <p className="mono">{blog.post.tocHeading}</p>
      <div className="toc-list" ref={listRef}>
        <span className="toc-bar" aria-hidden="true" />
        <ol>
          {sections.map(({ id, text }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={id === active ? 'is-active' : undefined}
                aria-current={id === active ? 'location' : undefined}
              >
                {text}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
