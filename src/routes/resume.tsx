import { createFileRoute } from '@tanstack/react-router'
import { resume } from '@/content/resume'
import { site } from '@/content/site'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/resume')({
  head: () => pageHead({ ...resume.meta, path: '/resume/' }),
  component: ResumePage,
})

function ResumePage() {
  return (
    <>
      <header className="wrap wrap--read sheet page-head">
        <p className="mono">{resume.eyebrow}</p>
        <h1>{site.name}</h1>
        <p className="lede">{resume.intro}</p>
        {resume.pdf ? (
          <div className="actions">
            <a className="btn btn-ink" href={resume.pdf.href}>
              <span>{resume.pdf.label}</span>
            </a>
          </div>
        ) : (
          <p className="page-links">
            <span>{resume.pdfPending}</span>
            <a className="link" href={site.emailHref}>
              {site.email}
            </a>
          </p>
        )}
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
        <dl className="pwo pwo--flat">
          {resume.skills.map((skill) => (
            <div key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
