import type { ComponentProps } from 'react'

/** Lazy image for prose. Width and height come from the build (plugins/rehype-images.ts) when the file is local. */
export function Img(props: ComponentProps<'img'>) {
  // eslint-disable-next-line jsx-a11y/alt-text -- alt arrives with the spread props from the Markdown image
  const image = <img loading="lazy" decoding="async" {...props} title={undefined} />
  if (!props.title) return image
  return (
    <figure>
      {image}
      <figcaption>{props.title}</figcaption>
    </figure>
  )
}

/** For images that are not co-located with the post. Co-located ones use `![alt](./file.png "Caption")`. */
export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return <Img src={src} alt={alt} title={caption} />
}
