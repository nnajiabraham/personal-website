import { site, socials } from '@/content/site'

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
        <small>{site.footer.copyright}</small>
      </div>
    </footer>
  )
}
