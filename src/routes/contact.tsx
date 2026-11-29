import { createFileRoute } from '@tanstack/react-router'
import { Elsewhere } from '@/components/Elsewhere'
import { contact, site } from '@/content/site'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/contact')({
  head: () => pageHead({ ...contact.meta, path: '/contact/' }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <header className="wrap wrap--read sheet page-head">
        <p className="mono">{contact.eyebrow}</p>
        <h1>{contact.heading}</h1>
        <p className="lede">{contact.intro}</p>
        <a className="big link" href={site.emailHref}>
          {site.email}
        </a>
        <p className="contact-note">{contact.note}</p>
      </header>
      <section className="wrap wrap--read sheet about-sec" aria-labelledby="elsewhere">
        <h2 id="elsewhere">{contact.socialsHeading}</h2>
        <Elsewhere />
      </section>
    </>
  )
}
