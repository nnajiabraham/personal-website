import { Link, createFileRoute } from '@tanstack/react-router'
import cessna from '@/assets/cessna.jpg?w=320&h=400&fit=cover&format=webp'
import f1 from '@/assets/f1-grid.jpg?w=320&h=400&fit=cover&format=webp'
import garden from '@/assets/overalls-greenery.jpg?w=320&h=400&fit=cover&format=webp'
import headshot from '@/assets/headshot-bw.jpg?w=480&h=600&fit=cover&position=top&format=webp'
import { Elsewhere } from '@/components/Elsewhere'
import { about } from '@/content/site'
import { pageHead, personJsonLd } from '@/lib/seo'

export const Route = createFileRoute('/about')({
  head: () => pageHead({ ...about.meta, path: '/about/', jsonLd: personJsonLd }),
  component: AboutPage,
})

const photos = { cessna, garden, f1 }

function AboutPage() {
  const { header, work, how, outside, elsewhere } = about
  return (
    <>
      <header className="wrap wrap--read sheet about-head">
        <div>
          <p className="mono">{header.eyebrow}</p>
          <h1>{header.heading}</h1>
          <p className="lede">{header.lede}</p>
        </div>
        <figure className="about-photo">
          <img src={headshot} alt={header.headshot.alt} width={240} height={300} />
          <figcaption>{header.headshot.caption}</figcaption>
        </figure>
      </header>

      <section className="wrap wrap--read sheet about-sec prose" aria-labelledby="work">
        <h2 id="work">{work.heading}</h2>
        {work.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="how">
        <h2 id="how">{how.heading}</h2>
        <ul className="how">
          {how.items.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong> <span>{item.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="outside">
        <h2 id="outside">{outside.heading}</h2>
        {outside.items.map((item) => (
          <div className={'photo' in item ? 'hobby' : 'hobby hobby--text'} key={item.body}>
            {'photo' in item && (
              <figure>
                <img
                  src={photos[item.photo.id]}
                  alt={item.photo.alt}
                  loading="lazy"
                  width={160}
                  height={200}
                />
                <figcaption>{item.photo.caption}</figcaption>
              </figure>
            )}
            <p>
              {item.body}
              {'link' in item && (
                <>
                  {' '}
                  <Link className="link" to={item.link.to} hash={item.link.hash}>
                    {item.link.label}
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        ))}
      </section>

      <section className="wrap wrap--read sheet about-sec" aria-labelledby="elsewhere">
        <h2 id="elsewhere">{elsewhere.heading}</h2>
        <Elsewhere />
      </section>
    </>
  )
}
