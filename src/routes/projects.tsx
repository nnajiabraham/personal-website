import { createFileRoute } from '@tanstack/react-router'
import { WorkDetails } from '@/components/WorkDetails'
import { projects } from '@/content/site'
import { sideProjects, sideProjectsHeading, work, workGroups } from '@/content/work'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/projects')({
  head: () => pageHead({ ...projects.meta, path: '/projects/' }),
  component: ProjectsPage,
})

function ProjectsPage() {
  return (
    <>
      <header className="wrap wrap--read sheet page-head">
        <p className="mono">{projects.eyebrow}</p>
        <h1>{projects.heading}</h1>
        <p className="lede">{projects.intro}</p>
      </header>

      {workGroups.map((group) => (
        <section
          className="wrap wrap--read sheet about-sec"
          key={group.id}
          aria-labelledby={`group-${group.id}`}
        >
          <h2 id={`group-${group.id}`}>{group.label}</h2>
          {work
            .filter((entry) => entry.group === group.id)
            .map((entry) => (
              <article className="project" key={entry.id} id={entry.id}>
                <header>
                  <h3>{entry.title}</h3>
                  <p className="mono">{entry.meta.join(' · ')}</p>
                </header>
                <p className="project-summary">{entry.summary}</p>
                <WorkDetails entry={entry} />
              </article>
            ))}
        </section>
      ))}

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="group-side">
        <h2 id="group-side">{sideProjectsHeading}</h2>
        {sideProjects.map((project) => (
          <article className="project" key={project.id} id={project.id}>
            <header>
              <h3>{project.title}</h3>
            </header>
            <p className="project-summary">{project.summary}</p>
            <p>{project.body}</p>
            <p className="page-links">
              {project.links.map((link) => (
                <a className="link" key={link.url} href={link.url}>
                  {link.label}
                </a>
              ))}
            </p>
          </article>
        ))}
      </section>
    </>
  )
}
