# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, weighted equally (confirmed by Umang, 2026-12-21):

- Recruiters hiring for software and AI internships or new-grad roles, skimming
  for who Umang is, what they built and where they worked.
- Research leads (professors, lab leads) judging research ability through
  Tessera, RouterRL and the DaSH Lab work.
- Builders and peers on X and GitHub who judge the craft of the site itself and
  the open-source work.

All three arrive from a link (résumé, profile, post) and give the page a short
first look before deciding whether to read further. (Inferred.)

## Product Purpose

Umang Goel's personal portfolio. It shows who Umang is (computer science at
BITS Pilani, Goa, B.E. '28), their projects, experience, achievements and
GitHub activity, and how to get in touch. Success means a visitor can place
Umang, find the strongest work and reach them within seconds.

## Capabilities and Constraints

- Next.js 16.5 App Router with `cacheComponents` and partial prefetching,
  TypeScript, Tailwind v4 through the Turbopack loader. Read the bundled docs
  in `node_modules/next/dist/docs/` before using Next.js APIs.
- GitHub repository links are resolved from the public GitHub API at build or
  request time, with verified fallbacks.
- Contribution data is a static snapshot in `src/app/contributions.json`.
- Work proceeds one step at a time; each step is reviewed before the next.

## Brand Commitments

- Binding reference for now: [aniketpawar.com](https://www.aniketpawar.com)
  (MIT, [source](https://github.com/Aniket-508/aniketpawar.com)). Umang wants
  the site close to it, including its interactions and fonts, and plans to
  diverge later. Borrow patterns only, never its identity or copy.
- Umang wants to be creative with shades of white and black and other colours
  later; the current step is black and white only.
- Anti-reference: the previous version of this site (condensed serif display
  headings, mono eyebrow labels, credential strip, chip tags, sidebar rail,
  card grid), which reads as AI-generated.

## Evidence on Hand

- Portrait: `public/art/umang.webp`.
- Real project illustrations: `public/art/tessera-cover.webp` (Tessera) and
  `public/art/interview-cover.webp` (InterviewAI). The other covers in
  `public/art/` (`tessera.webp`, `router.webp`, `interview.webp`,
  `campus.webp`) are stand-ins, not final art.
- Project, experience and achievement facts: `src/app/portfolio.ts`.
- Contributions: `src/app/contributions.json`.
- Absent, do not fabricate: website URLs for GenQuery, DaSH Lab and
  Developers' Society; a résumé PDF; a booking link; social accounts beyond
  GitHub (UmangGoel10), LinkedIn, email and Codeforces (UmangGoel19).

## Product Principles

- Content leads; the interface recedes around it.
- Craft shows in the small interactions, not in decoration.
- Facts only: no invented links, numbers or claims.
- Reach parity with the reference first, then make it Umang's own.

## Accessibility & Inclusion

No specific needs stated. Working default (inferred): WCAG 2.2 AA contrast,
visible keyboard focus, and `prefers-reduced-motion` respected.
