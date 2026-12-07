# Flightline

A precise, open ledger. Strong rules, square corners, and compact equipment labels.

[Home](index.html) · [Article](blog-post.html) · [About](about.html)

## What changed versus B

A larger name and a separate sunken facts panel replace B’s compact paired hero. Writing keeps a manifest layout but loses the enclosing card. Projects share a single ruled grid. Square corners and small numbered accent markers carry the aviation reference.

## Why it works on a phone

The name and role are immediately legible. The email and resume buttons appear before the longer introduction, finishing at about 481px in a 390 × 844 viewport. All six navigation links remain visible. Tables and code scroll locally. No content is truncated.

## Refinement after review

Removed the duplicated hero and section divider. Removed the second divider above About’s Work section. Paired the mobile role label with the small portrait and kept the contact buttons ahead of the longer intro.

## Temptation

I considered green-yellow telemetry text. The telemetry stays in ink, with the accent used behind the section numbers and on status dots. No fixed rule was waived.

## Evidence

Every page has an exact 1440 × 900 and 390 × 844 viewport capture in `screenshots/`, plus full-page captures and comparisons against B. See [design QA](design-qa.md) and [verification results](verification.json).

Serve from the repository root with `python3 -m http.server 4173`, then visit `/docs/2026-09-site-redesign/mockups/variants/flightline/`. The mockups also open directly as local files; clipboard behavior is best checked on localhost. Fonts are self-hosted in `../assets/fonts/` with their OFL licenses. Photos reference the original shared `../../assets/`.
