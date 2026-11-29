import { Link, createFileRoute } from '@tanstack/react-router'
import headshot from '@/assets/headshot-bw.jpg?w=288&format=webp'
import headshotThumb from '@/assets/headshot-bw.jpg?w=112&h=112&fit=cover&position=top&format=webp'
import { Finder } from '@/components/home/Finder'
import { Wave } from '@/components/home/Wave'
import { getHomeEntries } from '@/content/home-index'
import { home } from '@/content/site'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () => pageHead({ ...home.meta, path: '/' }),
  component: HomePage,
})

const entries = getHomeEntries()

function HomePage() {
  const { hero, facts } = home
  return (
    <>
      <section className="wrap sheet hero" aria-labelledby="name">
        <div className="hero-text">
          <div className="eyebrow">
            <img className="thumb" src={headshotThumb} alt="" width={56} height={56} />
            <p className="mono">
              {hero.eyebrow.role}
              <span className="sep"> · </span>
              <span className="nw">{hero.eyebrow.location}</span>
            </p>
          </div>
          <h1 id="name">{hero.name}</h1>
          <p className="role">{hero.role}</p>
          <p className="intro">{hero.body}</p>
          <div className="actions">
            <a className="btn btn-ink" href={hero.ctaPrimary.href}>
              <span>{hero.ctaPrimary.label}</span>
            </a>
            <Link className="btn btn-ghost" to={hero.ctaSecondary.to}>
              <span>{hero.ctaSecondary.label}</span>
            </Link>
          </div>
        </div>
        <div className="hero-photo">
          <img src={headshot} alt={hero.photoAlt} width={144} height={192} />
        </div>
        <dl className="facts" aria-label={facts.ariaLabel}>
          {facts.items.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>
                {'live' in fact && <span className="live" aria-hidden="true" />}
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
        <Wave />
      </section>
      <Finder entries={entries} />
    </>
  )
}
