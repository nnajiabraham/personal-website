/**
 * All page copy, keyed by the slot names in docs/2026-09-site-redesign/copy.md.
 * Components read from here; swapping copy never touches a component.
 */

export const SITE_URL = 'https://nnajiabraham.com'

const EMAIL = 'nnaji.abraham+web@gmail.com'
const ALBUM_ID = '4uDZESDQhmIwc47G8Qesko'

export type Social = { id: string; label: string; handle: string; url: string }

export const socials: Social[] = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/nnajiabraham', url: 'https://www.linkedin.com/in/nnajiabraham' },
  { id: 'github', label: 'GitHub', handle: 'nnajiabraham', url: 'https://github.com/nnajiabraham' },
  { id: 'twitter', label: 'Twitter/X', handle: '@nnajiabraham', url: 'https://twitter.com/nnajiabraham' },
  { id: 'medium', label: 'Medium', handle: '@nnajiabraham', url: 'https://medium.com/@nnajiabraham' },
  { id: 'spotify', label: 'Spotify', handle: 'Artist page', url: 'https://open.spotify.com/artist/4nea0DllTPwOWq3lWNZE8Q' },
  { id: 'youtube', label: 'YouTube', handle: 'Album playlist', url: 'https://youtube.com/playlist?list=OLAK5uy_nOHGSScfouChxDb1TgdJb78s-gFCJEWbw' },
]

const social = (id: string) => socials.find((s) => s.id === id)!.url

export const site = {
  name: 'Abraham Nnaji',
  titleRole: 'Senior Software Engineer',
  location: 'BC, Canada',
  email: EMAIL,
  emailHref: `mailto:${EMAIL}`,
  skipLink: 'Skip to content',
  brandAriaLabel: 'Abraham Nnaji, home',
  nav: {
    ariaLabel: 'Primary',
    items: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Writing', to: '/blog' },
      { label: 'Work', to: '/projects' },
      { label: 'Resume', to: '/resume' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  rss: { label: 'RSS', url: '/rss.xml' },
  footer: {
    lead: 'Recruiting, a question about a post, or a soccer take. Email works best.',
    status: {
      prefix: 'status:',
      items: [
        'building engineering platforms',
        'powering production agents',
        'listening to lo-fi',
        'flying: PPL in progress',
        'wiring Arduino garden sensors',
        'watching the F1 midfield',
      ],
    },
    copyright: '© 2026 Abraham Nnaji · BC, Canada · no tracking',
  },
  ui: { copy: 'Copy', copied: 'Copied' },
} as const

const headshotAlt =
  'Black and white studio portrait of a smiling bearded man in a dark blazer over a light crew-neck T-shirt against a dark background.'

export const home = {
  meta: {
    title: 'Abraham Nnaji · Senior Software Engineer',
    description:
      'Senior Software Engineer in BC, Canada. Building engineering platforms for production agents and developer workflows. Previously multi-tenant PaaS, payments, and AWS.',
  },
  hero: {
    eyebrow: { role: 'Senior Software Engineer', location: 'BC, Canada' },
    name: 'Abraham Nnaji',
    role: "I'm currently building engineering platforms that power production agents and improve developer workflows.",
    body: 'That means shared cloud infrastructure, shipping pipelines with eval gates, and tracing that explains why a run failed or got expensive. Before agents, I built multi-tenant PaaS systems, ran live payments migrations, and managed a lot of AWS.',
    ctaPrimary: { label: 'Email me', href: `mailto:${EMAIL}` },
    ctaSecondary: { label: 'Resume', to: '/resume' },
    photoAlt: headshotAlt,
  },
  facts: {
    ariaLabel: 'At a glance',
    items: [
      { label: 'Role', value: 'Senior Software Engineer' },
      { label: 'Now', value: 'Engineering platforms for production agents', live: true },
      { label: 'Before', value: 'Multi-tenant PaaS, payments, AWS' },
      { label: 'Base', value: 'BC, Canada' },
      { label: 'Off duty', value: 'Lo-fi, Arduino, gardening, F1, student pilot' },
    ],
  },
  index: {
    srHeading: 'Writing, work, and music',
    search: { label: 'Filter writing, work, and music', placeholder: 'Filter writing, work, music...' },
    count: { all: '{n} entries', filtered: '{n} of {total}' },
    chips: { ariaLabel: 'Show', all: 'All', writing: 'Writing', work: 'Work', music: 'Music' },
    legend: { filter: 'filter', move: 'move', open: 'open' },
    kind: { work: 'work', post: 'post', external: 'external', note: 'note', talk: 'talk', music: 'music' },
    /** How many recent posts join the external entries on Home. */
    recentPosts: 3,
    /** Row order on Home. Each slot takes the next entry of that group; leftovers follow. */
    order: ['writing', 'work', 'work', 'work', 'work', 'work', 'writing', 'music', 'work', 'writing', 'work', 'writing'],
    music: {
      title: 'I also make lo-fi. This is the album.',
      description: {
        before: 'Click to load the Spotify player. Also available as a ',
        youtubeLabel: 'YouTube playlist',
        between: ', with more tracks on my ',
        artistLabel: 'Spotify artist page',
        after: '.',
      },
      meta: 'Lo-fi · Spotify · YouTube',
      playAriaLabel: 'Play the album on Spotify',
      embedTitle: 'Spotify album player',
      albumUrl: `https://open.spotify.com/album/${ALBUM_ID}`,
      embedUrl: `https://open.spotify.com/embed/album/${ALBUM_ID}?utm_source=generator&theme=0`,
      artistUrl: social('spotify'),
      youtubeUrl: social('youtube'),
      search: 'lo-fi lofi album spotify youtube music side project',
    },
    empty: { prefix: 'Nothing matches that. Try', suggestions: ['agents', 'stripe', 'lo-fi'] },
    footnote: {
      stamp: 'Cleared for release',
      text: 'Work I can talk about. The rest is under NDA, which is a compliment to the work.',
    },
    moreWork: { label: 'All work', to: '/projects' },
    moreWriting: { label: 'All writing', to: '/blog' },
  },
} as const

export const about = {
  meta: {
    title: 'About · Abraham Nnaji',
    description:
      'Senior Software Engineer in BC, Canada building platforms for production agents and developer workflows. Outside work: lo-fi music, Arduino, gardening, F1, and flight training.',
  },
  header: {
    eyebrow: 'About',
    heading: 'Senior Software Engineer. Now: platforms for production agents. Before: multi-tenant PaaS, payments, AWS.',
    lede: 'I like the layer between an engineer having an idea and a team running it safely in production. That is where most of my work sits. Based in BC, Canada; email is the best way to reach me.',
    headshot: { alt: headshotAlt, caption: 'Abraham Nnaji · BC, Canada' },
  },
  work: {
    heading: 'Work',
    paragraphs: [
      "I'm a Senior Software Engineer currently building engineering platforms that power production agents and improve developer workflows. Most days that means versioned cloud modules, shipping stacks with prompt promotion and eval gates, and guardrails wired into starter templates so authors do not have to remember them.",
      'Before agents, I spent several years building a developer platform for a multi-tenant product: storage isolation so partner brands could run on shared infrastructure, a live payments migration with no safe failure mode, a pricing service locked down to a single write funnel, and a typed design system that held together through a rebrand. I led technical designs and small teams on several of those launches, and release-managed more repositories than I care to count.',
    ],
  },
  how: {
    heading: 'How I work',
    items: [
      { title: 'Reversible first steps.', body: 'An interim architecture with a stated migration path beats an end-state build I cannot justify yet.' },
      { title: 'Divergence is not a defect.', body: 'In review, I separate deliberate trade-offs from bugs and verify high-severity findings in the source myself.' },
      { title: 'Enablement over gatekeeping.', body: 'The best control is the one that lets a team say yes.' },
      { title: 'Honest about noise.', body: 'If a gain sits within run-to-run variance, I say so and wait for a larger sample.' },
      { title: 'Leave the map better than you found it.', body: 'Cold takeovers and tricky incidents get written up for whoever lands there next.' },
    ],
  },
  outside: {
    heading: 'Outside work',
    items: [
      {
        photo: {
          id: 'cessna',
          alt: 'Standing on a sunny airport apron beside a white Cessna Skyhawk with orange stripes, wearing sunglasses and giving two thumbs up.',
          caption: 'Student pilot · PPL in progress',
        },
        body: "I'm a student pilot working toward a private licence. Flying rewards the same habits as platform engineering: checklists, honest debriefs, and never trusting a single instrument.",
      },
      {
        body: "I make lo-fi music. There is an album on Spotify and YouTube, linked on the home page because I'm proud of it and slightly self-conscious, in roughly equal measure.",
        link: { label: 'The album', to: '/', hash: 'music' },
      },
      {
        photo: {
          id: 'garden',
          alt: 'Sitting on a low stone wall in front of dense evergreen foliage, wearing sunglasses and black overalls with one strap unbuckled.',
          caption: 'Outdoors · garden season',
        },
        body: 'I spend warm months in the garden and tinker with Arduino and small electronics, mostly sensors and small builds that keep me close to hardware.',
      },
      {
        photo: {
          id: 'f1',
          alt: 'Sitting inside a painted starting-grid box on the asphalt track at the Montreal Grand Prix, smiling and miming a steering wheel while spectators walk behind under a yellow Pirelli banner.',
          caption: 'Grid walk · Canadian Grand Prix, Montreal',
        },
        body: 'I watch a lot of soccer and Formula 1, and I have strong opinions about the midfield. Every so often I go to a rave with friends and come back with fewer opinions.',
      },
      {
        body: "I'm a bit private online. This site covers what I want to share; the rest is for people who ask over coffee.",
      },
    ],
  },
  elsewhere: { heading: 'Elsewhere', emailLabel: 'Email' },
} as const

export const projects = {
  meta: {
    title: 'Work · Abraham Nnaji',
    description:
      'Selected engineering work by Abraham Nnaji across AI agent platforms, developer tooling, payments migrations, multi-tenant systems, and side projects.',
  },
  eyebrow: 'Work',
  heading: 'Cleared for Release',
  intro: 'Work I can talk about. The rest is under NDA, which is a compliment to the work.',
  field: { problem: 'Problem', did: 'What I did', outcome: 'Outcome' },
} as const

export const blog = {
  meta: {
    title: 'Writing · Abraham Nnaji',
    description:
      'Engineering notes, articles, and external posts by Abraham Nnaji on platforms, production agents, and developer tooling.',
  },
  eyebrow: 'Writing',
  heading: 'Writing',
  intro:
    'Notes on engineering platforms, production agents, and the Linux setup snags I documented in 2019. External posts open where they were published.',
  rss: { label: 'RSS feed', href: '/rss.xml' },
  filterAll: 'All topics',
  tag: { heading: 'Tagged: {tag}', back: 'All writing' },
  post: {
    back: 'All writing',
    tocHeading: 'On this page',
    updatedPrefix: 'Updated',
    previous: 'Previous',
    next: 'Next',
    draft: 'Draft · not published',
    seriesPart: 'Part {part} of {total}',
  },
  external: { badge: 'external', hint: 'Opens on {publication}' },
} as const

export const contact = {
  meta: {
    title: 'Contact · Abraham Nnaji',
    description:
      'Get in touch with Abraham Nnaji by email, or find his work on LinkedIn, GitHub, Twitter/X, Medium, Spotify, and YouTube.',
  },
  eyebrow: 'Contact',
  heading: 'Say hello',
  intro: 'Recruiting, a question about a post, or a soccer take. Email works best.',
  note: 'Based in BC, Canada. No contact form, just a direct inbox.',
  socialsHeading: 'Elsewhere',
} as const

export const notFound = {
  meta: { title: '404 · Abraham Nnaji', description: 'There is nothing parked at this URL.' },
  eyebrow: '404',
  heading: 'Wrong runway.',
  body: 'There is nothing parked at this URL. Head back to the home page and try another route.',
  cta: { label: 'Back to home', to: '/' },
} as const
