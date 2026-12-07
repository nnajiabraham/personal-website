# Margin

An editorial layout. Open lists, generous margins, and a small arched portrait.

[Home](index.html) · [Article](blog-post.html) · [About](about.html)

## What changed versus B

The hero opens out, the facts become a horizontal ledger, and Home section labels sit in a left margin. Writing loses the table header and enclosing panel. Projects become full-width editorial entries with small category labels. The article uses a larger, lighter headline and a metadata row.

## Why it works on a phone

The name and role are immediately legible. The email and resume buttons appear before the longer introduction, finishing at about 485px in a 390 × 844 viewport. All six navigation links remain visible. Tables and code scroll locally. No content is truncated.

## Refinement after review

Reduced the opening desktop gap and brought the writing section closer to the facts. Paired the role label and portrait on phones. The left margin becomes an ordinary section heading on small screens.

## Temptation

I considered a serif for the article body. The editorial character comes from Red Hat Display at weight 500, spacing, and composition. The body remains Red Hat Text. No fixed rule was waived.

## Evidence

Every page has an exact 1440 × 900 and 390 × 844 viewport capture in `screenshots/`, plus full-page captures and comparisons against B. See [design QA](design-qa.md) and [verification results](verification.json).

Serve from the repository root with `python3 -m http.server 4173`, then visit `/docs/2026-09-site-redesign/mockups/variants/margin/`. The mockups also open directly as local files; clipboard behavior is best checked on localhost. Fonts are self-hosted in `../assets/fonts/` with their OFL licenses. Photos reference the original shared `../../assets/`.
