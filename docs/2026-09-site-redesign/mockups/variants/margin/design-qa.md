# Margin: design QA

Date: 2026-10-21.

## Target and evidence

Source visual truth: `../../b-groundcrew/` and `../../c-greenhouse/index.html` (`.tile--music`), governed by `../../../design-brief.md`. This is an intentional design variant, so composition changes below are expected rather than fidelity defects.

Implementation: `index.html`, `blog-post.html`, `about.html`, `style.css`, and `app.js` in this directory.

Full-view comparisons: [desktop source and implementation](screenshots/qa-1440x900-comparison.png), [mobile source and implementation](screenshots/qa-390x844-comparison.png). Each board pairs the same page and initial state, with B on the left and this variant on the right. The source and implementation appear together in each comparison image.

CSS viewports: 1440 × 900 and 390 × 844. Viewport PNGs use exactly those pixel dimensions at device scale 1. Desktop comparison images scale both captures to 720 × 450; mobile comparisons keep both at 390 × 844. Full-page captures use the same viewport and extend vertically. Captures use reduced motion, loaded fonts, decoded photos, initial scroll, no loaded players, and the current primary navigation state.

Focused evidence: [desktop article and code](screenshots/article-code-1440x900.png), [mobile code](screenshots/article-code-390x844.png), [mobile table](screenshots/article-table-390x844.png). Full-page captures for all three routes are also in `screenshots/`.

## Findings and refinements

- Pass 1, P2: mobile hero spacing left an unnecessary empty region beside the portrait. The role label now shares that row, with the name below. Compare [first capture](screenshots/iteration-1-index-390x844.png) with [final capture](screenshots/index-390x844.png).
- Direction-specific refinement: Reduced the opening desktop gap and brought the writing section closer to the facts. Paired the role label and portrait on phones. The left margin becomes an ordinary section heading on small screens.
- Pass 2, P2: the document and article headings both supplied an anchor offset. Clicking the contents list could leave the previous item active. Removed the duplicate heading offset and verified clicking the eval section updates `aria-current`.
- Pass 2, P2: callout labels and contents indices stretched to the full content height. Aligned both to the first line. Checked the final article and full-page captures.
- No actionable P0, P1, or P2 findings remain.

## Required surfaces

- Fonts and typography: only self-hosted Red Hat Display, Red Hat Text, and Red Hat Mono. All three loaded in every captured route. Body remains 17 to 18px with 1.6 line height. Article prose is capped at 65ch. About is a single 42rem column. Headline weights and wrapping vary intentionally.
- Spacing and layout: An editorial layout. Open lists, generous margins, and a small arched portrait. Checked complete pages, sticky navigation, rows, project panels, captions, article components, and footer. No horizontal document overflow at 320, 390, 768, 1024, or 1440px. Mobile tables and code scroll within their own regions.
- Colors and tokens: every palette token matches the brief. Accent is never a text color, including in the dark album tile. Meta on sunken surfaces uses ink-2. The article’s warning chip is the sole fall-color hint. Axe WCAG A/AA checks found zero violations on desktop and mobile across all three pages.
- Image quality and assets: original supplied photos, correct aspect ratios, no generated substitutes. One small portrait on Home, three contextual hobby photos on About, zero photos in the article. About’s redundant header portrait was removed because B used four photos and the brief allows three. Monogram and play symbol are carried over from the source.
- Copy and content: browser text-fragment comparison preserves all page copy from B. The only section-label change is “NDA-filtered” to “Selected work”, in line with the brief’s rule against exposing sensitivity labels. No em dashes, emoji, phone numbers, or employer-internal names were added. Only alt text and UI feedback needed for the mockup were adjusted.

## Interactions and checks

- Home email and resume buttons finish at about 485px in the 844px phone viewport.
- Six-link, two-row mobile navigation. Correct current page and visible keyboard focus.
- Skip link is the first keyboard stop and moves focus to the main landmark.
- Home, About, article, Projects anchor, Contact anchor, and email destinations checked.
- Copy button writes the actual code text to the clipboard and reports success only after writing.
- Contents navigation and active section tracking verified.
- Spotify and video facades create no iframe until clicked. Frame URL, title, and retained artist link verified using intercepted remote responses. Real media playback was not tested.
- Reduced motion: zero animations and zero nonessential transition durations. Footer status is deliberately static, with no ambient timer. Monogram is static.
- Zero uncaught browser errors in the initial page captures. No production application files changed.

Machine-readable checks: [verification.json](verification.json).

## Intentional mockup limits

B’s `#` placeholders remain for Resume, archive/tag destinations, more projects, and adjacent posts. The video facade retains B’s placeholder video ID. These three requested pages demonstrate the layouts; this work does not create the other production pages or a resume PDF.

## Rule I considered bending

I considered a serif for the article body. The editorial character comes from Red Hat Display at weight 500, spacing, and composition. The body remains Red Hat Text. No fixed rule was waived.

final result: passed
