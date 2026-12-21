# Step 1: Layout and Text Styles Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the home page as aniketpawar.com's single 640px column with its exact text roles, in black and white only.

**Architecture:** Tailwind v4 (already installed) is wired through the Turbopack loader; neutral OKLCH tokens and the three font roles live in `globals.css` as `@theme` variables. Small shared pieces (`Section`, `ArrowLink`, `buttonClass`) live in `src/components/`; each home section is its own server component in `src/components/home/`, composed by `src/app/page.tsx`. Old components and fonts are removed once nothing imports them.

**Tech Stack:** Next.js 16.5 (App Router, `cacheComponents`), React 19.3, TypeScript, Tailwind CSS 4.3 via `@tailwindcss/turbopack`. No new runtime dependencies in this step.

**Spec:** `docs/superpowers/specs/2026-12-21-portfolio-redesign-design.md`, section "Step 1: layout and text styles, black and white".

## Global Constraints

- Black and white only: every colour comes from the neutral tokens; no hue, no images except the portrait.
- Tokens: background `oklch(1 0 0)`, foreground `oklch(.145 0 0)`, primary `oklch(.205 0 0)`, primary-foreground `oklch(.985 0 0)`, secondary `oklch(.97 0 0)`, secondary-foreground `oklch(.205 0 0)`, muted `oklch(.97 0 0)`, muted-foreground `oklch(.556 0 0)`, border `oklch(.922 0 0)`, ring `oklch(.708 0 0)`, radius `0.625rem`.
- Fonts: Geist (text), Plus Jakarta Sans 500 italic (section titles only), Geist Mono (tech lines only). Self-hosted from `public/fonts/`.
- Column `max-width: 640px`; header `padding: 40px 16px 0`; main `padding-block: 56px`; sections `padding: 24px 16px`.
- Copy comes from `src/app/portfolio.ts`; no invented URLs, numbers or claims. Unknown org URLs render as plain text.
- Out of scope: preview cards, intro animation, nav dropdowns, sound, theme toggle, sibling dimming, section entrance motion, project pages, colour.
- Read the relevant page in `node_modules/next/dist/docs/` before using a Next.js API.
- Commits: small (two to four files), on branch `redesign/step-1-type`, message ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. At 390px wide nothing scrolls the page sideways: the long email handle, project rows with links, and experience rows wrap. (Test in Task 5.)
2. The contribution calendar scrolls inside its own region on a phone instead of widening the page. (Test in Task 4.)
3. Keyboard focus is visible on every link and button, in black and white. (Test in Task 2.)
4. With reduced motion, the arrow-link gap and underline change instantly. (Test in Task 2.)
5. A project without a repository (Campus Street View) shows no empty link slot. (Test in Task 5.)

**Test harness.** The project has no test runner. Each task's tests are entries in `scripts/check-type-roles.js`, a browser function run on `http://localhost:3100` with the Playwright MCP `browser_evaluate` tool (or pasted into DevTools). It returns an array of failure strings; an empty array is a pass. Each task appends its entries before implementing.

---

### Task 1: Foundation: branch, Tailwind, tokens, fonts

**Files:**
- Modify: `next.config.ts`, `.gitignore`
- Replace: `src/app/globals.css`
- Create: `public/fonts/plus-jakarta-sans-500-italic.woff2` (via font-fetch), `scripts/check-type-roles.js`

**Interfaces:**
- Produces: Tailwind utilities `bg-background text-foreground text-primary text-muted-foreground border-border bg-primary text-primary-foreground bg-secondary text-secondary-foreground bg-muted ring-ring`, font utilities `font-sans font-heading font-mono`, `rounded-lg` = 10px; `scripts/check-type-roles.js` exporting nothing, containing one arrow function `() => string[]` with a `roles` array of `{ selector: string, all?: boolean, styles: Record<string, string | RegExp> }`.

- [ ] **Step 1: Preserve the current uncommitted work**

```bash
git switch -c redesign/step-1-type
git add src/app/globals.css src/app/greeting.tsx src/app/page.tsx src/app/portfolio-index.tsx src/app/portfolio.ts src/app/project-gallery.tsx
git commit -m "Save greeting and layout edits before the redesign"
```
Expected: `git status` shows only untracked `PRODUCT.md`, `docs/`, `public/art/*-cover.webp`, `.playwright-mcp/`.

- [ ] **Step 2: Write the failing check**

Create `scripts/check-type-roles.js` with the runner (query each selector, compare each computed style; a `RegExp` must match, a string must equal) and these first roles:

```js
{ selector: "body", styles: { fontFamily: /^Geist/, backgroundColor: "oklch(1 0 0)", color: "oklch(0.145 0 0)" } },
{ selector: "main", styles: { maxWidth: "640px", paddingTop: "56px", paddingBottom: "56px" } },
```

- [ ] **Step 3: Run it to see it fail**

Run in the browser on `http://localhost:3100`. Expected: `body` fails on `backgroundColor` and `color` (today they are hex, so they compute to `rgb(...)`), and `main` fails on `maxWidth`.

- [ ] **Step 4: Wire Tailwind and replace the stylesheet**

`next.config.ts`: keep `cacheComponents` and `partialPrefetching`; add `turbopack.rules["*.css"] = { loaders: ["@tailwindcss/turbopack"] }` as in `node_modules/next/dist/docs/app/getting-started/css.md`.
Fetch the title face: `/Users/umanggoel/.claude/skills/impeccable/scripts/impeccable font-fetch 'Plus Jakarta Sans' --weights 500 --italic --out public/fonts`; keep only the latin 500 italic file, renamed `plus-jakarta-sans-500-italic.woff2`, and add the font's OFL licence as `public/fonts/plus-jakarta-sans-OFL.txt`.
`globals.css`: `@import "tailwindcss";` then `@font-face` for Geist (`/fonts/geist.woff2`, 100 900), Geist Mono (`/fonts/geist-mono.woff2`, 100 900), Plus Jakarta Sans (500, italic); `:root` tokens from Global Constraints; `@theme inline` mapping `--color-*` and `--font-sans: Geist, ui-sans-serif, system-ui, sans-serif`, `--font-mono: "Geist Mono", ui-monospace, monospace`, `--font-heading: "Plus Jakarta Sans", Geist, sans-serif`, `--radius-lg: var(--radius)`; base layer: `body` = `bg-background text-foreground font-sans antialiased`, `::selection` = primary on primary-foreground, `:focus-visible` = `outline: 2px solid var(--ring); outline-offset: 2px`, `html { scroll-behavior: smooth }` inside `@media (prefers-reduced-motion: no-preference)`.
`.gitignore`: add `/.playwright-mcp`.

- [ ] **Step 5: Run the check again**

Expected: the `body` role passes; `main` still fails (Task 3 builds it). `npm run build` succeeds.

- [ ] **Step 6: Commit**

```bash
git add next.config.ts .gitignore src/app/globals.css public/fonts/plus-jakarta-sans-500-italic.woff2 public/fonts/plus-jakarta-sans-OFL.txt scripts/check-type-roles.js
git commit -m "Wire Tailwind, neutral tokens and the reference fonts"
```

### Task 2: Shared text pieces

**Files:**
- Create: `src/components/section.tsx`, `src/components/arrow-link.tsx`, `src/components/button.ts`
- Modify: `src/app/icons.tsx` (add Tabler `arrowUpRight`: `M17 7l-10 10` and `M8 7l9 0l0 9`, 24-unit viewBox, stroke 2)

**Interfaces:**
- Consumes: tokens and font utilities from Task 1.
- Produces:
  - `Section({ id, title, action, className, children }: { id: string; title?: string; action?: React.ReactNode; className?: string; children: React.ReactNode }): React.JSX.Element` renders `<section id className="px-4 py-6 …">`; when `title` is set, a row with `<h2>` (role "Section title") and `action` pushed right, `gap-4` below it.
  - `ArrowLink({ href, children, size = "sm", className }: { href: string; children: React.ReactNode; size?: "sm" | "xs"; className?: string }): React.JSX.Element` — pattern 1 from the spec. `http` hrefs open in a new tab with `rel="noreferrer"`.
  - `buttonClass(variant: "default" | "outline" | "secondary", size?: "default" | "sm"): string`.

- [ ] **Step 1: Write the failing checks**

Append to `roles` (selectors target the home page once Task 3 places these pieces):

```js
{ selector: "section h2", all: true, styles: { fontFamily: /^"Plus Jakarta Sans"/, fontSize: "20px", fontStyle: "italic", fontWeight: "500", lineHeight: "27.5px", color: "oklch(0.205 0 0)" } },
{ selector: "[data-arrow-link]", all: true, styles: { display: "inline-flex", columnGap: "2px", color: "oklch(0.556 0 0)" } },
{ selector: "[data-arrow-link]", pseudo: "::after", all: true, styles: { height: "1.5px", width: "0px", bottom: "-2px", transitionDuration: "0.3s" } },
{ selector: "a[data-button]", all: true, styles: { height: "32px", fontSize: "14px", fontWeight: "500", borderRadius: "10px" } },
```
Extend the runner to read `getComputedStyle(el, pseudo)` when `pseudo` is set.

- [ ] **Step 2: Implement the three components**

`ArrowLink` class list (Tailwind): `relative inline-flex items-center gap-0.5 text-muted-foreground transition-all hover:gap-1 hover:text-primary active:text-primary after:absolute after:-bottom-0.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full focus-visible:after:w-full motion-reduce:transition-none motion-reduce:after:transition-none`, plus `text-sm` or `text-xs`; children in a `<span>`, then the 16px arrow icon; carries `data-arrow-link`.
`buttonClass` base: `inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-transparent text-sm font-medium whitespace-nowrap transition-[background-color,border-color] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px [&_svg]:size-4`; sizes `default` = `h-8 px-2.5`, `sm` = `h-7 px-2.5 text-[0.8rem]`; variants `default` = `bg-primary text-primary-foreground hover:bg-primary/80`, `outline` = `border-border bg-background hover:bg-muted`, `secondary` = `bg-secondary text-secondary-foreground hover:bg-muted`. Anchors using it carry `data-button`.

- [ ] **Step 3: Pin focus and reduced motion**

Append and expect pass after Task 3 renders links:

```js
// Review Focus 3: focus ring visible on links and buttons
{ selector: "a[data-button]", focus: true, styles: { boxShadow: /oklch\(0\.708 0 0 \/ 0\.5\)/ } },
{ selector: "[data-arrow-link]", focus: true, styles: { outlineStyle: "solid", outlineWidth: "2px" } },
```
Runner: when `focus` is set, call `el.focus({ focusVisible: true })` before reading styles. For Review Focus 4, run the check once with the Playwright MCP `browser_emulate_media` set to `reducedMotion: "reduce"` and assert `[data-arrow-link]` has `transitionDuration: "0s"`.

- [ ] **Step 4: Type-check and lint**

Run: `npx tsc --noEmit && npm run lint`. Expected: no errors.

- [ ] **Step 5: Commit**

```bash
git add src/components/section.tsx src/components/arrow-link.tsx src/components/button.ts src/app/icons.tsx
git commit -m "Add section, arrow link and button text styles"
```

### Task 3: Header, profile intro, footer and page shell

**Files:**
- Create: `src/components/site-header.tsx`, `src/components/site-footer.tsx`, `src/components/home/intro.tsx`
- Replace: `src/app/page.tsx`

**Interfaces:**
- Consumes: `Section`, `ArrowLink`, `buttonClass`, `Icon` (`github`, `mail`, `linkedin`); `profile` from `portfolio.ts`; `getProjectRepositories()` from `github-repositories.ts` (returns `Record<string, { url: string; language: string | null }>`).
- Produces: `SiteHeader(): JSX.Element`, `SiteFooter(): JSX.Element`, `async Intro(): Promise<JSX.Element>`; page shell `<div class="flex min-h-dvh flex-col">` with `<main class="mx-auto w-full max-w-screen-sm py-14">`.

- [ ] **Step 1: Write the failing checks**

```js
{ selector: "header nav a", all: true, styles: { fontSize: "14px", fontWeight: "400" } },
{ selector: "header", styles: { maxWidth: "640px", paddingTop: "40px", paddingLeft: "16px" } },
{ selector: "#about h1", styles: { fontFamily: /^Geist/, fontSize: "24px", fontWeight: "600", lineHeight: "33px", letterSpacing: "-0.6px", color: "oklch(0.205 0 0)" } },
{ selector: "#about [data-role='role']", styles: { fontSize: "16px", lineHeight: "22px", color: "oklch(0.556 0 0)" } },
{ selector: "#about p.intro", styles: { fontSize: "14px", lineHeight: "24px", color: "oklch(0.556 0 0)" } },
{ selector: "#about p.intro a", all: true, styles: { fontWeight: "500", color: "oklch(0.145 0 0)", textDecorationLine: "underline" } },
{ selector: "#about img", styles: { width: "60px", height: "60px", borderRadius: "50%" } },
{ selector: "footer p", all: true, styles: { fontSize: "12px", lineHeight: "16px", color: "oklch(0.556 0 0)" } },
```

- [ ] **Step 2: Run to see them fail**

Expected: every new selector reports "not found".

- [ ] **Step 3: Implement**

Header: nav anchors `home` → `#about` (foreground), `work` → `#projects`, `extras` → `#performance`, `contact` → `#socials` (muted, hover foreground, `gap-4`, first link `-ml-2.5` padding as in reference, 14px); right side one 28px ghost icon link to `profile.github` with `aria-label="GitHub"`.
Intro (`<Section id="about">`, `space-y-4`): 60px round portrait `public/art/umang.webp` (`next/image`, `alt="Portrait of Umang Goel"`, `preload`); name `Umang Goel`; role line `Software & AI systems` (`data-role="role"`, existing copy); paragraph `p.intro` keeping the existing sentence, with prose links: "BITS Pilani, Goa" → `https://www.bits-pilani.ac.in/goa/` (verified), "what agents remember" → the Tessera repository URL, "how to route between models" → the Router-RL repository URL; prose links are plain underlined text, weight 500, foreground. Buttons: `Send an email` (default, `mail` icon, `mailto:`) and `LinkedIn` (outline, `linkedin` icon).
Footer: inside the 640px column, `border-t pt-3 pb-3`, `Last updated · Dec 21, 2026` from `contributions.json` `end` formatted `MMM d, yyyy` in UTC, and `© 2026 Umang Goel`.
Page: header, main with `Intro` only for now, footer. Remove `Greeting` and `PortfolioIndex` from the page.

- [ ] **Step 4: Run the checks**

Expected: every role passes except `section h2` (no titled section until Task 4) and the two `[data-arrow-link]` roles (no arrow links until Task 5); the runner reports a selector with zero matches as "not found".

- [ ] **Step 5: Commit**

```bash
git add src/components/site-header.tsx src/components/site-footer.tsx src/components/home/intro.tsx src/app/page.tsx
git commit -m "Rebuild header, intro and footer in the single column"
```

### Task 4: Performance section

**Files:**
- Modify: `src/app/contributions.tsx` (moves rendering to Tailwind classes; keep its data logic)
- Modify: `src/app/page.tsx` (render it after `Intro`)

**Interfaces:**
- Consumes: `Section` with `id="performance" title="performance."`.
- Produces: `Contributions(): JSX.Element` (same export name).

- [ ] **Step 1: Write the failing checks**

```js
{ selector: "#performance [data-level]", all: true, styles: { width: "11px", height: "11px", borderRadius: "2px" } },
{ selector: "#performance [data-level='0']", styles: { backgroundColor: "oklch(0.556 0 0 / 0.05)" } },
{ selector: "#performance [data-level='4']", styles: { backgroundColor: "oklch(0.556 0 0 / 0.8)" } },
{ selector: "#performance [data-role='total']", styles: { fontSize: "14px", color: "oklch(0.556 0 0)" } },
// Review Focus 2: the calendar scrolls inside its region on a phone
{ selector: "#performance [role='region']", styles: { overflowX: "auto" } },
```
Plus, at 390px wide: `document.documentElement.scrollWidth === 390`.

- [ ] **Step 2: Implement**

Blocks 11px, gap 3px, radius 2px, levels 0–4 as `muted-foreground` at 5%, 20%, 40%, 60%, 80% (from the reference source), each with `data-level` and the existing `title` tooltip text. Month labels 14px foreground above. Footer row: `69 contributions in the last year` (`data-role="total"`, from `data.total`) left; `Less` + five 11px swatches + `More` right, 14px muted. Calendar region keeps `tabIndex={0}`, `role="region"` and its aria-label.

- [ ] **Step 3: Run the checks, then commit**

Expected: pass at 1440px and 390px.
```bash
git add src/app/contributions.tsx src/app/page.tsx
git commit -m "Restyle contributions as the performance section"
```

### Task 5: Projects, experience, achievements, stack, socials

**Files:**
- Create: `src/components/home/projects.tsx`, `src/components/home/experience.tsx`, `src/components/home/achievements.tsx`, `src/components/home/stack.tsx`, `src/components/home/socials.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `Section`, `ArrowLink`, `buttonClass`, `Icon`; `projects`, `experience`, `achievements`, `stack`, `profile` from `portfolio.ts`; `getProjectRepositories()`.
- Produces: `async Projects()`, `Experience()`, `Achievements()`, `Stack()`, `Socials()`, each returning `JSX.Element`.

- [ ] **Step 1: Write the failing checks**

```js
{ selector: "#projects h3, #experience h3, #achievements h3", all: true, styles: { fontSize: "16px", fontWeight: "400", lineHeight: "24px", color: "oklch(0.205 0 0)" } },
{ selector: "#projects [data-role='body'], #experience [data-role='body'], #achievements [data-role='body']", all: true, styles: { fontSize: "14px", lineHeight: "20px", color: "oklch(0.556 0 0)" } },
{ selector: "#projects [data-arrow-link]", all: true, styles: { fontSize: "12px" } },
{ selector: "#socials [data-arrow-link]", all: true, styles: { fontSize: "14px" } },
{ selector: "#experience [data-role='dates']", all: true, styles: { fontSize: "14px", fontVariantNumeric: "tabular-nums", color: "oklch(0.556 0 0)" } },
{ selector: "#stack [data-role='tech']", all: true, styles: { fontFamily: /^"Geist Mono"/, fontSize: "12px", lineHeight: "16px" } },
// Review Focus 5: Campus Street View has no repository and no empty link slot
{ selector: "#projects [data-project='Campus Street View'] [data-arrow-link]", count: 0 },
```
Runner: `count` asserts the number of matches. At 390px: `document.documentElement.scrollWidth === 390` (Review Focus 1).

- [ ] **Step 2: Implement**

Projects (`title="projects."`): rows `py-4` divided by `divide-y divide-border`; each row `data-project={title}`: `h3` title (not a link yet) with `GitHub` `ArrowLink size="xs"` on the right when a repository URL exists; summary below as body. Under the list, a centred `View all` secondary small button to `${profile.github}?tab=repositories`.
Experience (`title="experience."`): rows `py-4 space-y-2`: `h3` = `${role}, ${organization}`; dates right (`data-role="dates"`); `description` as body. No "at," line (no org URLs on hand).
Achievements (`title="achievements."`): rows like projects; Codeforces row gets `ArrowLink size="xs"` labelled `Profile` to its `href`.
Stack (`title="stack."`): one row per group: group label as body, tools as one tech line joined by ` / ` (`data-role="tech"`, Geist Mono 12px, `text-secondary-foreground opacity-70`). Spec amendment: per-job tech lines would need facts not on hand, so the existing grouped stack is kept here instead.
Socials (`id="socials" title="socials."`): `grid grid-cols-1 sm:grid-cols-2`, rows `py-2 flex items-center gap-4`: 16px monochrome icon + `ArrowLink` 14px: GitHub `@UmangGoel10`, LinkedIn `Umang Goel`, Email (the address, `break-all`), Codeforces `@UmangGoel19` (add a Codeforces glyph to `icons.tsx` drawn as three bars of the logo, one stroke weight).
Page order: Intro, Contributions, Projects, Experience, Achievements, Stack, Socials.

- [ ] **Step 3: Run the checks at 1440px and 390px, then commit**

```bash
git add src/components/home/projects.tsx src/components/home/experience.tsx src/components/home/achievements.tsx src/app/page.tsx
git commit -m "Add projects, experience and achievements lists"
git add src/components/home/stack.tsx src/components/home/socials.tsx src/app/icons.tsx
git commit -m "Add stack and socials sections"
```

### Task 6: Remove the old look

**Files:**
- Delete: `src/app/project-gallery.tsx`, `src/app/project-section.tsx`, `src/app/portfolio-index.tsx`, `src/app/greeting.tsx`, `public/fonts/instrument-serif.woff2`, `public/fonts/instrument-serif-italic.woff2`, `public/fonts/instrument-serif-OFL.txt`
- Modify: `src/app/portfolio.ts` (drop `tone` from `Project` if nothing reads it)

Keep `src/app/routing-demo.tsx` and the stand-in covers: the project pages step uses them.

- [ ] **Step 1: Confirm nothing imports them**

Run: `grep -rn "project-gallery\|project-section\|portfolio-index\|greeting\|instrument-serif\|\.tone\b" src`. Expected: no matches outside the files being deleted.

- [ ] **Step 2: Delete, then build**

Run: `npx tsc --noEmit && npm run lint && npm run build`. Expected: all succeed.

- [ ] **Step 3: Commit**

```bash
git add -A src/app/project-gallery.tsx src/app/project-section.tsx src/app/portfolio-index.tsx src/app/greeting.tsx src/app/portfolio.ts
git commit -m "Remove the gallery, index rail and greeting overlay"
git add -A public/fonts
git commit -m "Remove Instrument Serif"
```

### Task 7: Verify against the reference

- [ ] **Step 1: Full role check**

Run `scripts/check-type-roles.js` at 1440×900 and 390×844. Expected: `[]` at both.

- [ ] **Step 2: Type detector**

Run: `/Users/umanggoel/.claude/skills/impeccable/scripts/impeccable detect --json --scope type 'src'`. Expected: no findings other than `overused-font` for Geist and Plus Jakarta Sans, which Umang confirmed (match the reference exactly).

- [ ] **Step 3: Side-by-side screenshots**

Full-page screenshots of `http://localhost:3100` and `https://www.aniketpawar.com` at 1440px, saved in `.playwright-mcp/`. Compare section title, name, intro, list rows, footer: same face, size, weight and colour per role. Record any difference with its computed values.

- [ ] **Step 4: Hand back**

Report what passed, what differs from the reference and why, and the open content questions (org URLs, résumé, socials, booking link).
