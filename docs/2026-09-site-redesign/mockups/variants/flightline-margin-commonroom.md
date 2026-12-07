# Flightline, Margin, Commonroom

Three static B+C variants, 2026-10-21. Each contains the requested Home, article, and About pages, its own CSS, and minimal vanilla JavaScript. No production source files changed.

[Interactive comparison](flightline-margin-commonroom.html)

| Direction | Change from B | Best quality | Rule considered, kept intact |
| --- | --- | --- | --- |
| [Flightline](flightline/index.html) | Open manifest, square rules, shared project grid, sunken facts panel | Strong information hierarchy | Green-yellow telemetry text: kept ink text and accent markers |
| [Margin](margin/index.html) | Marginal section headings, horizontal facts, open project entries, lighter headlines | Most expressive minimalism | Serif reading face: kept the Red Hat family |
| [Commonroom](commonroom/index.html) | Rounded paper panels, reading cards, soft buttons, inset metadata | Warmest presentation | Larger portrait and background glows: kept small photos and flat tokens |

My preference is Margin. It feels most distinctive while leaving the work and writing easy to scan. Flightline is closest to the chosen Groundcrew direction. Commonroom explores a warmer tone without changing the palette.

## Fixed constraints

The exact palette tokens and three font families are shared. Green-yellow is a background, underline, or mark, never text. All fonts are self-hosted for reliable offline mockup rendering. The dark album tile uses warm paper text and an accent play surface with ink on it.

All main-page text from B is preserved, except the allowed section label “NDA-filtered”, now “Selected work”. About has three contextual hobby photos. B’s fourth photo, the repeated header portrait, was removed to meet the fixed photo limit. Page content is otherwise preserved, including every photo caption and all hobby paragraphs.

Motion is deliberately quiet: underline and color feedback, a small post arrow response, copy feedback, and contents tracking. The footer stays static. Reduced motion removes all nonessential transitions. No load animation, em dashes, emoji, phone numbers, pure white or black, or employer-internal names were added.

## Review and validation

Each option received a desktop/mobile visual pass and a refinement pass. The mobile role label now sits beside the small portrait, buttons precede the longer intro, duplicated Flightline rules were removed, Margin’s opening spacing was tightened, and Commonroom’s mobile panels were adjusted. Shared fixes cover table scrolling, contents anchor offsets, compact callout labels, and truthful clipboard feedback.

All nine pages have exact 1440 × 900 and 390 × 844 PNGs, plus full-page captures, in each variant’s `screenshots/`. Source-versus-variant boards include all three pages at both sizes. First-pass Home captures are retained to make the refinement visible.

Browser checks found zero uncaught errors in the page captures and zero Axe WCAG A/AA violations on desktop or mobile. All routes fit 320, 390, 768, 1024, and 1440px without document overflow. Skip links, local navigation, clipboard content, contents tracking, player facades, and reduced motion were verified. Actual streaming playback was outside the check.

| Direction | Phone CTA bottom | QA | Screenshots |
| --- | --- | --- | --- |
| Flightline | 481px | [Passed](flightline/design-qa.md) | [Folder](flightline/screenshots/) |
| Margin | 485px | [Passed](margin/design-qa.md) | [Folder](margin/screenshots/) |
| Commonroom | 519px | [Passed](commonroom/design-qa.md) | [Folder](commonroom/screenshots/) |

## Preview

From the repository root: `python3 -m http.server 4173`. Open `http://localhost:4173/docs/2026-09-site-redesign/mockups/variants/flightline-margin-commonroom.html`.

B’s placeholder destinations remain for the pages outside this three-page mockup scope, including the owner-supplied resume PDF, archive/tag destinations, and adjacent posts. The video retains B’s placeholder video ID.
