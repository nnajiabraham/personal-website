import { createFileRoute } from '@tanstack/react-router'
import { Fragment } from 'react'
import { resume } from '@/content/resume'
import { SITE_URL, site, socials } from '@/content/site'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/resume')({
  head: () => pageHead({ ...resume.meta, path: '/resume/' }),
  component: ResumePage,
})

const bare = (url: string) => url.replace('https://', '').replace('www.', '')

/** Contact line for the printed PDF, where the nav and footer are hidden. */
const printContacts = [
  { label: bare(SITE_URL), href: SITE_URL },
  { label: site.email, href: `mailto:${site.email}` },
  ...socials
    .filter((social) => social.id === 'linkedin' || social.id === 'github')
    .map((social) => ({ label: bare(social.url), href: social.url })),
]

function ResumePage() {
  return (
    <>
      <header className="wrap wrap--read sheet page-head">
        <p className="mono">{resume.eyebrow}</p>
        <h1>{site.name}</h1>
        <p className="lede">{resume.intro}</p>
        <p className="print-only">
          {printContacts.map((contact, i) => (
            <Fragment key={contact.href}>
              {i > 0 && ' · '}
              <a href={contact.href}>{contact.label}</a>
            </Fragment>
          ))}
        </p>
        <div className="actions">
          <a className="btn btn-ink" href={resume.pdf.href} download>
            <span>{resume.pdf.label}</span>
          </a>
        </div>
      </header>

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="experience">
        <h2 id="experience">{resume.experienceHeading}</h2>
        {resume.experience.map((job) => (
          <article className="project" key={job.company}>
            <header>
              <h3>
                {job.role} · {job.company}
              </h3>
              <p className="mono">
                {job.period} · {job.location}
              </p>
            </header>
            <ul className="bullets">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="skills">
        <h2 id="skills">{resume.skillsHeading}</h2>
        <dl className="pwo">
          {resume.skills.map((skill) => (
            <div key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="certifications">
        <h2 id="certifications">{resume.certificationsHeading}</h2>
        <ul className="credentials">
          {resume.certifications.map((cert) => (
            <li key={cert.name}>
              <span>{cert.name}</span>
              <span className="mono">{cert.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="education">
        <h2 id="education">{resume.educationHeading}</h2>
        <ul className="credentials">
          {resume.education.map((entry) => (
            <li key={entry.school}>
              <span>
                {entry.program} · {entry.school}
              </span>
              <span className="mono">{entry.period}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
