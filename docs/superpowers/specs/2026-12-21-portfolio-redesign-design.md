# Portfolio redesign: match aniketpawar.com's interactions

Date: 2026-12-21
Status: approved with amendments (2026-12-21); building in steps, step 1 first

## Intent

Umang's portfolio currently reads as AI-generated: a condensed display serif
(Instrument Serif), tiny mono labels with coloured squares above every card, an
icon credential strip, pill tags, a "Let's *talk.*" sign-off, a left sidebar
rail, and a card grid. Umang wants the site to land close to
[aniketpawar.com](https://www.aniketpawar.com) (MIT licensed,
[source](https://github.com/Aniket-508/aniketpawar.com)), which Umang likes a lot.
Umang plans to make it distinctly their own later; for now the goal is to nail its
small interactions, UX and components exactly.

Main visitors (assumed, not yet confirmed): recruiters and research leads who
give the page about 30 seconds.

## Goals

- One 640px column, quiet type, lists instead of cards, the same section order
  and rhythm as the reference.
- Every interaction below reproduced with the reference's timings and easing.
- Umang's content (projects, experience, achievements, contributions) mapped
  into that structure without inventing facts.

## Non-goals (for now)

- Making it look different from the reference. That is Umang's next step.
- A blog, crafts pages, registry, testimonials, sponsors, token-stats charts.
- Live GitHub contribution fetching (the static `contributions.json` stays).
- Analytics and event tracking.

## Anti-goals

- Any leftover of the current look: serif display headings, mono eyebrow
  labels, chips, card borders around list items, the sidebar.
- Copying Aniket's identity: the name, photo, copy, projects, product icons
  or the sound patch name. Only the patterns are borrowed.
- Placeholder links or made-up URLs. Unknown links render as plain text.

## Approaches considered

1. **Close to the reference** (chosen by Umang). Same column, structure and
   interactions; Umang's illustrations appear in grid view, project pages and
   previews.
2. Same column with the illustrations as the visible fingerprint in list rows.
   Rejected for now: Umang wants parity first, differentiation later.
3. Keep the current wide layout and restyle. Rejected: the layout is half of
   what reads as generic.

## Interaction inventory (the checklist)

Values are taken from the reference source and measured in the browser.

### 1. Link with arrow (list links: socials, project Website/GitHub, experience org)

- `inline-flex`, `gap: 2px` → `4px` on hover (text and arrow spread apart).
- Tabler `arrow-up-right` at 16px after the text.
- `::after` line: absolute, `bottom: -2px`, `left: 0`, `height: 1.5px`,
  `width: 0` → `100%`, `transition: all 300ms cubic-bezier(.4,0,.2,1)`.
- Colour muted → ink on hover, active, and while its preview is open.
- While the preview card is open (`data-popup-open`) the underline stays drawn.

### 2. Inline prose link (hero sentence)

- Plain underline (no arrow, no animation), `font-weight: 500`, ink colour.
- Opens a preview card with `delay ≈ 0` (instant), side `bottom`, align `start`.

### 3. Preview card ("glimpse")

- Base UI `PreviewCard`, portal, `align: start`, `alignOffset: 0`,
  `sideOffset: 4`. Side `right` for list links, `bottom` for hero and project
  links. Default open delay (600ms) for list links.
- 320px wide, radius 10px, 1px ring at ink/10%, `shadow-md`, no padding.
- Enter: fade from 0, scale from 95%, slide 8px from the trigger side, 100ms,
  `transform-origin` from the trigger. Exit mirrors it.
- Body: image at 1200:630 with a bottom border (skeleton while loading, fades
  in over 200ms); then a row of 28px icon box + title (truncate, semibold) +
  hostname (right, xs, muted); a two-line-clamped description; a small dark
  "Learn more" button. The whole card is a link.
- Data: fetched server-side from each URL's `og:image`, `<title>`,
  `description`, with a Google favicon URL; cached with `"use cache"`.
  Failure falls back to favicon + hostname only. Internal project links use the
  project's own engraving as the image and its summary as the description.

### 4. Sibling dimming

- Lists of projects, experience and socials are a `group`. Hovering one row
  sets all rows to 30% opacity and the hovered row to 100%, 50ms transition.

### 5. Section entrance

- Each section: fade in, slide up 20px, blur from 12px to 0, 600ms, fill
  both. Staggered delays: header 0, intro 0, performance 200ms, projects
  300ms, experience 400ms, achievements 500ms, socials 600ms, footer 700ms.
  Header slides down from -40px instead.
- Reduced motion: no slide or blur, instant.

### 6. Section title with copy-link

- Lowercase title ending in a full stop, Plus Jakarta Sans 20px, 500 italic.
- On hover a ghost icon button (Tabler `link`, 16px) appears next to it,
  linking to the section anchor.

### 7. Header

- 640px, `padding-top: 40px`. Left: `home`, `work ▾`, `extras ▾`, `contact`
  at 14px, muted → ink on hover; current one in ink.
- Dropdowns: Base UI `NavigationMenu`. One popup that morphs width and height
  between triggers, 350ms `cubic-bezier(.22,1,.36,1)`; chevron rotates 180°
  over 300ms.
- Right: icon buttons for GitHub, resume (only if a PDF exists), sound, theme.
  Each has a tooltip (delay 0) with a keyboard hint: `S` for sound, `D` for
  theme.
- Fixed 48px strip at the top of the viewport with `backdrop-blur-xl`, masked
  from opaque to transparent, so content blurs as it scrolls under.

### 8. Intro choreography (first visit per session)

- Screen covered by the background colour. Greetings flash centred, 180ms
  each, each with a 6px dot before it: Hello, नमस्ते, Bonjour, Hola, Ciao,
  Olá, こんにちは, Hallo.
- Then "I'm [38px avatar] Umang" centred for 600ms.
- Then avatar and first name travel to their header positions (Motion shared
  `layoutId`, 650ms, `cubic-bezier(.77,0,.175,1)`) while the curtain slides up
  (delay 780ms, 280ms, `cubic-bezier(.23,1,.32,1)`). Surname and role fade up
  2px after 580ms, role 60ms later.
- Body scroll locked during the intro. Skipped on later visits in the session,
  with `prefers-reduced-motion`, and when the URL has a hash.

### 9. Profile header

- 60px round avatar, name at 24px semibold, role line below it rotating every
  3s (TextFlip: exits blurring down 40%, enters from -20%, 300ms), with a
  one-time shimmer sweep across the text. It only runs while visible and the
  tab is focused.

### 10. Projects

- Header row: title + toolbar with list/grid toggle (two icon buttons in a
  pill group, pressed state).
- List: rows separated by thin lines, 16px vertical padding; title links to
  `/projects/[slug]` with underline on hover (offset 4px); Website/GitHub links
  (pattern 1, 12px, side `bottom`) on the right; description below in muted
  14px.
- Grid: two columns, the engraving (1200:630) above each title; the links
  become icon buttons with tooltips.
- Toggling list ↔ grid animates with the View Transitions API, 350ms
  `cubic-bezier(.22,1,.36,1)`; disabled under reduced motion.

### 11. Project page `/projects/[slug]`

- Same column. Back link, title, period, outline buttons for source links,
  the engraving, detail paragraphs, stack as a mono slash-separated line. The
  RouterRL page keeps the existing token-budget demo, restyled.

### 12. Experience

- Rows: "Role, Organisation" (16px), below it "at, " + org link (pattern 1,
  only if a URL is known), dates on the right (tabular numbers, muted), then
  the description and a mono slash-separated tech line.

### 13. Performance (contributions)

- Calendar of 11px blocks, 3px gap, 2px radius, five grey levels (ink at 5%,
  20%, 40%, 60%, 80%). Month labels above. Each block has a tooltip:
  "N contributions on dd.mm.yyyy". Footer: total on the left, Less ▪▪▪▪▪ More
  legend on the right. Scrolls horizontally on narrow screens.

### 14. Achievements

- Same row pattern as projects (title, optional link with preview, one-line
  detail).

### 15. Socials

- Two-column grid (one on mobile). Each row: 16px brand-coloured icon, 16px
  gap, handle as a pattern-1 link with preview (side right). Sibling dimming.

### 16. Footer and scroll-to-top

- Footer: thin top border; "Last updated · date" left, "© 2026 Umang Goel"
  right, 12px muted.
- Scroll-to-top: fixed bottom-right, appears after 400px; 30% opacity while
  scrolling down, 100% while scrolling up or hovered; smooth scroll.

### 17. Sound

- Short synthesised UI sounds via Web Audio (no samples): a soft tap on
  buttons and links, distinct on/off ticks for toggles, an open/close pair for
  menus. Small random detune so repeats don't sound mechanical. On by default
  (as in the reference), toggled with the speaker button or `S`, remembered in
  `localStorage`. The speaker icon animates: slash draws in, waves scale down
  and blur out.

### 18. Theme

- Light and dark, neutral OKLCH greys matching the reference tokens. Toggled
  by button or `D`, follows the system by default, no flash on load.

## Visual system

Umang wants to be creative with shades of white, black and other colours, but
**one step at a time: black and white only for now.** Colour comes in a later
step. The mockup in `.playwright-mcp/palettes.png` sampled its tones from the
stand-in covers, so option B's values are void; the real illustrations
(`public/art/tessera-cover.webp`, `public/art/interview-cover.webp`) sit on
warm paper with ink blue, orange and coral, and any colour step re-samples from
those.

Fonts (confirmed: match the reference exactly): Geist for text, Plus Jakarta
Sans 500 italic for section titles, Geist Mono for tech lines. Instrument Serif
is removed.

## Step 1: layout and text styles, black and white

Scope: restructure the home page into the reference's single column and apply
its text roles exactly, using only neutral greys. No colour accents, no images
other than the portrait, no preview cards, no intro animation, no nav
dropdowns, no sound, no theme toggle, no section entrance motion. The link
hover (gap widens, underline draws left to right) is a text style and is in
scope. Interactions from the inventory are later steps.

Tokens (light only for now): background `oklch(1 0 0)`, foreground
`oklch(.145 0 0)`, primary `oklch(.205 0 0)`, primary-foreground
`oklch(.985 0 0)`, muted `oklch(.97 0 0)`, muted-foreground `oklch(.556 0 0)`,
border `oklch(.922 0 0)`, radius 10px.

Layout: column `max-width: 640px`, centred. Header `padding: 40px 16px 0`.
Main `padding-block: 56px`. Each section `padding: 24px 16px`. Footer inside
the column, top border, `padding-block: 12px`.

| Role | Face | Size / line height | Weight | Colour | Other |
|---|---|---|---|---|---|
| Name (h1) | Geist | 24px / 1.375 | 600 | primary | tracking -0.025em |
| Role line | Geist | 16px / 1.375 | 400 | muted-foreground | |
| Intro prose | Geist | 14px / 24px | 400 | muted-foreground | paragraphs 8px apart |
| Prose link | Geist | inherit | 500 | foreground | underline, offset auto |
| Section title (h2) | Plus Jakarta Sans | 20px / 28px | 500 italic | primary | lowercase, ends with "."; the reference's source asks for 1.375 but its class merge drops it, so 28px is what renders |
| List item title | Geist | 16px / 1.5 | 400 | primary | underline on hover, offset 4px |
| List item body | Geist | 14px / 20px | 400 | muted-foreground | |
| Arrow link (lists) | Geist | 14px, or 12px in project rows | 400 | muted-foreground → primary | pattern 1 in the inventory |
| Meta / dates | Geist | 14px / 20px | 400 | muted-foreground | tabular numbers |
| Tech line | Geist Mono | 12px / 16px | 400 | secondary-foreground at 70% | items joined by " / " |
| Nav | Geist | 14px | 400 | muted-foreground; current = foreground | |
| Button | Geist | 14px | 500 | default: primary bg; outline: border | height 32px, radius 10px, padding 0 10px, gap 6px, 16px icon |
| Footer | Geist | 12px / 16px | 400 | muted-foreground | |

Home sections in order: profile + intro (avatar, name, role, one paragraph,
two buttons), performance. (contributions), projects. (list rows),
experience., achievements., socials., footer. The header shows the nav labels
(home, work, extras, contact) as plain anchors and a GitHub icon. The
project dialog, the "More on GitHub" grid, the credential strip, "What I use"
and "Let's talk" are removed; project detail pages are a later step, so project
titles are not links yet.

Copy stays factual and comes from `portfolio.ts`. Unknown org URLs render as
plain text. Buttons: "Send an email" (default) and "LinkedIn" (outline).

## Constraints

- Next.js 16.5 with `cacheComponents`. Read the bundled docs in
  `node_modules/next/dist/docs/` before using APIs.
- Tailwind v4 is installed but unused; wire it through the Turbopack loader in
  `next.config.ts` as the bundled docs describe.
- npm installs on this machine have timed out before; use IPv4 and low socket
  concurrency.
- The six files with uncommitted edits are built on, not discarded.

## Decisions made for Umang (check these)

- Tailwind v4 for the new styles, so the reference's class strings can be used
  as they are.
- New dependencies: `@base-ui/react`, `motion`, `tw-animate-css`, `clsx`,
  `tailwind-merge`, `@tabler/icons-react`, `next-themes`.
- Hand-written Web Audio sounds instead of the reference's `@web-kits/audio`.
- No haptics (iOS Safari has no vibration API).
- Project details move from the dialog to `/projects/[slug]` pages, as in the
  reference.
- The "What I use" section is folded into tech lines on experience and project
  pages.
- Nav: work ▾ = projects, experience, achievements; extras ▾ = performance;
  contact = socials.
- Preview images for GitHub repositories come from GitHub's own Open Graph
  images.

## Open questions for Umang

1. Website URLs for GenQuery, DaSH Lab and Developers' Society (for the
   "at, org ↗" previews). Without them the names show as plain text.
2. A resume PDF for the header's CV button. Without it the button is left out.
3. Social accounts beyond GitHub, LinkedIn, email and Codeforces (X, LeetCode,
   others)?
4. The reference's primary button is "Book a call". Do you have a booking
   link, or should the two buttons be "Send an email" and "LinkedIn"?

## Left to the builder

Component file layout, exact Tailwind class composition, how the static data
is typed, and test strategy (type-check, lint, build, and browser checks of
every inventory item at 1440px and 390px, in light and dark).
