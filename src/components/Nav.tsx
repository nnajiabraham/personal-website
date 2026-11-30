import { Link, useLocation } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import { site } from '@/content/site'

/** Sliding accent bar under the nav links (M2). It rests on the current page and follows hover and focus. */
function useNavIndicator(pathname: string) {
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    const bar = list?.querySelector<HTMLElement>('.indicator')
    if (!list || !bar) return
    const current = () => list.querySelector<HTMLElement>('a[aria-current="page"]')
    const move = (el: HTMLElement | null) => {
      if (!el) {
        bar.style.width = '0'
        return
      }
      const box = el.getBoundingClientRect()
      bar.style.width = `${box.width}px`
      bar.style.transform = `translateX(${box.left - list.getBoundingClientRect().left}px)`
    }
    const rest = () => move(current())
    const follow = (e: Event) => {
      const link = (e.target as HTMLElement).closest?.('a')
      if (link) move(link)
    }
    rest()
    void document.fonts?.ready.then(rest)
    list.addEventListener('mouseover', follow)
    list.addEventListener('focusin', follow)
    list.addEventListener('mouseleave', rest)
    list.addEventListener('focusout', rest)
    window.addEventListener('resize', rest)
    return () => {
      list.removeEventListener('mouseover', follow)
      list.removeEventListener('focusin', follow)
      list.removeEventListener('mouseleave', rest)
      list.removeEventListener('focusout', rest)
      window.removeEventListener('resize', rest)
    }
  }, [pathname])

  return listRef
}

export function Monogram() {
  return (
    <svg className="monogram" viewBox="0 0 30 26" aria-hidden="true">
      <path d="M1.5 20 L7.5 2 L13.5 20 M4 13 L11 13 M17 20 L17 2 L28 20 L28 2" />
      <path className="rule" d="M1 24.5 L29 24.5" />
    </svg>
  )
}

export function Nav({ widthClass }: { widthClass: string }) {
  const pathname = useLocation({ select: (location) => location.pathname })
  const listRef = useNavIndicator(pathname)
  return (
    <header className="nav">
      <div className={`wrap ${widthClass} nav-inner`}>
        <Link className="brand" to="/" aria-label={site.brandAriaLabel}>
          <Monogram />
          <span>{site.name}</span>
        </Link>
        <nav aria-label={site.nav.ariaLabel}>
          <ul className="nav-links" ref={listRef}>
            {site.nav.items.map((item) => (
              <li key={item.to}>
                <Link to={item.to} activeOptions={{ exact: item.to === '/' }}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li aria-hidden="true" className="indicator" />
          </ul>
        </nav>
      </div>
    </header>
  )
}
