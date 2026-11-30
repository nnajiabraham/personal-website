import { about, site, socials } from '@/content/site'

/** Email and socials as a list with handles. Used on About and Contact. */
export function Elsewhere() {
  const rows = [
    { id: 'email', label: about.elsewhere.emailLabel, handle: site.email, url: site.emailHref },
    ...socials,
  ]
  return (
    <ul className="elsewhere">
      {rows.map((row) => (
        <li key={row.id}>
          <a href={row.url} rel={row.id === 'email' ? undefined : 'me noopener'}>
            <span className="k">{row.label}</span>
            <span className="v">
              <span>{row.handle}</span>
            </span>
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
