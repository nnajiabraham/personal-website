# Commonroom

A softer collection. Quiet rounded panels and a warmer, more personal rhythm.

[Home](index.html) · [Article](blog-post.html) · [About](about.html)

## What changed versus B

The hero sits in a raised paper panel, with a nested sunken facts panel. Writing becomes three small reading cards. Buttons and tags have soft corners, About’s working principles become separate reading panels, and the article header has a quiet inset metadata surface.

## Why it works on a phone

The name and role are immediately legible. The email and resume buttons appear before the longer introduction, finishing at about 519px in a 390 × 844 viewport. All six navigation links remain visible. Tables and code scroll locally. No content is truncated.

## Refinement after review

Reduced mobile panel padding, kept the portrait to 64px on phones, and paired it with the role label. Increased supporting copy to the brief’s body scale. The album stays the only dark panel.

## Temptation

I considered a larger portrait and soft background glows. The home portrait remains at most 112px wide on desktop, and all surfaces use the existing flat paper tokens. No fixed rule was waived.

## Evidence

Every page has an exact 1440 × 900 and 390 × 844 viewport capture in `screenshots/`, plus full-page captures and comparisons against B. See [design QA](design-qa.md) and [verification results](verification.json).

Serve from the repository root with `python3 -m http.server 4173`, then visit `/docs/2026-09-site-redesign/mockups/variants/commonroom/`. The mockups also open directly as local files; clipboard behavior is best checked on localhost. Fonts are self-hosted in `../assets/fonts/` with their OFL licenses. Photos reference the original shared `../../assets/`.
