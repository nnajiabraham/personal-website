import { useEffect, useState } from 'react'
import { site, socials } from '@/content/site'

const CYCLE_MS = 6000
const FADE_MS = 300

/** Footer status line (M10): the item cycles every 6 s with a short crossfade. Static under reduced motion. */
function StatusLine() {
  const { prefix, items } = site.footer.status
  const [index, setIndex] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let fade = 0
    const timer = window.setInterval(() => {
      if (motion.matches || document.hidden) return
      setFading(true)
      fade = window.setTimeout(() => {
        setIndex((i) => (i + 1) % items.length)
        setFading(false)
      }, FADE_MS)
    }, CYCLE_MS)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(fade)
    }
  }, [items.length])

  return (
    <p className="status">
      <span className="dot" aria-hidden="true" />
      <span className="k">{prefix}</span>{' '}
      <span className={fading ? 'cycle is-fading' : 'cycle'}>{items[index]}</span>
    </p>
  )
}

export function Footer({ widthClass, showContact }: { widthClass: string; showContact: boolean }) {
  return (
    <footer className={`wrap ${widthClass} sheet footer`} id="contact">
      {showContact && (
        <>
          <p className="lead">{site.footer.lead}</p>
          <a className="big link" href={site.emailHref}>
            {site.email}
          </a>
        </>
      )}
      <ul className={showContact ? 'socials' : 'socials socials--top'}>
        {socials.map((social) => (
          <li key={social.id}>
            <a href={social.url} rel="me noopener">
              {social.label}
            </a>
          </li>
        ))}
        <li>
          <a href={site.rss.url}>{site.rss.label}</a>
        </li>
      </ul>
      <div className="footer-base">
        <StatusLine />
        <small>{site.footer.copyright}</small>
      </div>
    </footer>
  )
}
