import { useState } from 'react'

/** Facade (M9): nothing loads from YouTube until the reader clicks play. */
export function YouTube({
  id,
  title,
  caption,
  duration,
}: {
  id: string
  title: string
  caption?: string
  duration?: string
}) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      ) : (
        <button
          className="yt"
          type="button"
          aria-label={`Play video: ${title}`}
          onClick={() => setPlaying(true)}
        >
          <span>
            <span className="play">
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            {duration ? `Play · ${duration}` : 'Play'}
          </span>
        </button>
      )}
      <figcaption>{caption ?? title}</figcaption>
    </figure>
  )
}
