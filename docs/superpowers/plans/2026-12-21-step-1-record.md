# Step 1 build record

Decisions made during the build of docs/superpowers/plans/2026-12-21-step-1-layout-and-type.md (and the intro pulled forward after it), with what each costs if wrong. Copied from the executor's ledger.

## Rulings

- Ruling: work on branch redesign/step-1-type in the main working tree, not a git worktree — the user approved this branch and the dev server (port 3100) and node_modules live here — cost if wrong: none beyond a dirty main tree, which the branch avoids.
- Ruling: role checks run in the browser via Playwright MCP (no test runner in the project); task-done's shell suite is `npx tsc --noEmit && npm run lint && npm run build` — cost if wrong: browser results live in this ledger, not in a re-runnable CI command.
- Task 1: Ruling: Step 1 split the six uncommitted files into three commits (tone removal; greeting+stylesheet; dialog controls) plus two for spec/PRODUCT.md/plan/art — user prefers small commits — cost if wrong: none.
- Task 1: Ruling: check script defines globalThis.checkTypeRoles and is loaded with page.addScriptTag({path}) — the Playwright sandbox has no fs/import — cost if wrong: none.
- Task 1: Ruling: colours compared as canvas pixels (±2 per channel) — Tailwind's build serialises oklch() as equivalent lab(); string compare tested the serialiser — cost if wrong: a 1–2 step grey difference would pass.
- Task 1: Ruling: .impeccable/config.json committed with overused-font exceptions for Geist, Geist Mono, Plus Jakarta Sans (user chose "Match exactly"); hook cache ignored — cost if wrong: hook stays quiet about fonts the user later wants changed.
- Task 2: Ruling: browser roles for Section/ArrowLink/buttons go GREEN in Tasks 3–5 when the page renders them; Task 2 gated by tsc+lint+build — components have no standalone page — cost if wrong: a component bug surfaces one task later.
- Task 2: Ruling: button focus check asserts the 3px ring in boxShadow, not its colour string (oklch→lab serialisation) — cost if wrong: ring colour unchecked.
- Task 2: Ruling: text size lives in the size map and border colour in each variant (no tailwind-merge) so no two utilities fight over one property — cost if wrong: none.
- Task 2: Ruling: ArrowUpRight exported as its own component in icons.tsx (24-unit Tabler viewBox) instead of a 20-unit `paths` entry — cost if wrong: none.
- Task 3: Ruling: avatar radius check accepts Tailwind's rounded-full value (calc(infinity*1px) → huge px) as well as 50% — cost if wrong: none.
- Task 3: Ruling: footer year and "last updated" both come from contributions.json `end` (no `new Date()` in a cached server component) — cost if wrong: footer shows the snapshot date, not deploy date.
- Task 3: Ruling: added a visually hidden "Skip to content" link targeting main#content (kept from the old page) — cost if wrong: none.
- Task 4: Ruling: calendar scroller uses direction:rtl (inner ltr) so narrow viewports open on the newest weeks; the reference opens on the oldest — Umang's activity is concentrated in recent months — cost if wrong: one CSS property to revert.
- Task 4: Ruling: total copy is "69 contributions in the last year" (data spans Dec 2025–Dec 2026, not a calendar year) — cost if wrong: copy tweak.
- Task 4: Ruling: colour matcher also accepts oklab()/color-mix() serialisations — cost if wrong: none.
- Task 5: Ruling: ArrowLink transition narrowed from transition-all to transition-[color,gap] — the check caught the focus outline animating from 3px currentColor to the 2px ring over 150ms — cost if wrong: none; hover effect unchanged.
- Task 5: Ruling: check fixes — display accepts flex (inline-flex is blockified inside flex rows); default-size button check scoped to #about, separate 28px/12.8px check for the sm "View all"; reduced-motion asserts transition-property none (Tailwind transition-none keeps duration) — cost if wrong: none.
- Task 5: Ruling: Campus Street View check asserts the row exists AND has no link slot (a bare count:0 passed before implementation) — cost if wrong: none.
- Task 5: Ruling: "View all" secondary sm button to GitHub repositories kept from the reference's projects section; replaces the removed "More on GitHub" grid — cost if wrong: one element.
- Task 5: Ruling: profile.codeforces added in portfolio.ts and reused by achievements + socials; Codeforces icon drawn as three outline bars — cost if wrong: icon art.
- Task 5: Ruling: socials links carry a visually hidden platform name ("GitHub: @UmangGoel10") for screen readers — cost if wrong: none.
- Task 6: Ruling: kept routing-demo.tsx, the stand-in covers and Project fields (cover, insight, details, stack, period) and experience.initials — the project-pages step uses them — cost if wrong: a few unused fields until then.
- Task 7: Ruling: section title line-height 28px, not the spec's 1.375 — the reference's tailwind-merge drops leading-snug when text-xl is added, so 28px is what renders; spec table corrected — cost if wrong: 0.5px.
- Intro (spec item 8, pulled forward at user's request after step 1): Ruling: pre-paint <head> script sets html[data-intro=play] only when the intro will play (home, no hash, unseen this session, no reduced motion); CSS cover shows only then and fades itself after 4s if JS never takes over — the reference covers every load until hydration (white flash on repeat visits, blank page if JS fails) — cost if wrong: none.
- Intro: Ruling: decision read via useSyncExternalStore (server snapshot false) instead of setState in a layout effect — react-hooks/set-state-in-effect lint error — cost if wrong: none.
- Intro: Ruling: InlineScript helper from the bundled Next guide renders the head script inert on the client — React dev error "Encountered a script tag" — cost if wrong: none.
- Intro: Ruling: greetings are Umang's old set (Hello, नमस्ते, Bonjour, Hola, Ciao, Olá, こんにちは, Hallo) at the reference's 180ms each; "I'm [photo] Umang"; no replay button or skip control (the reference has none) — cost if wrong: re-add a control.
- Final: Ruling: #3 deleted greeting — resolved at the user's request by the intro commits acc865e..4b36a32 (spec item 8 built now) — cost if wrong: none.
- Final: Ruling: #4 "stack." section and "View all" button beyond the Step 1 list — kept pending Umang's yes/no — cost if wrong: one section and one button to delete.
- Final: Ruling: declined-to-judge "uncommitted intro work" — now committed and covered by scripts/check-intro.js, but reviewed only by its author — cost if wrong: an intro bug a fresh reviewer would catch.
- Final: Ruling: declined-to-judge github-repositories.ts, the first three commits, contributions.json — pre-existing, unchanged by this work; stand as is — cost if wrong: none new.
- Final: Ruling: declined-to-judge clean-export build — build ran green in the working tree after every task and after the fix — cost if wrong: none observed.

## Deferred minors (from the final review)

- calendar aria-label says "on small screens" but it scrolls at every width.
- document rtl-scroller caveats (scrollLeft ≤ 0; narrow grid hugs the right edge) in contributions.tsx.
- aria-label on <p> for the Less/More legend is ignored; use hidden text or role="img".
- repeated link names ("GitHub" ×3, "Profile", "View all") — add hidden context like the socials.
- break-all on every social link; scope it to the email.
- experience dates sit ~2px above the title baseline (items-start → items-baseline).
- social handles hard-coded; derive from githubUsername / profile.codeforces.
- header links' transition-colors fades the focus outline in over 150ms.
- check-script gaps — overflow check uses innerWidth; pixel() treats two unparseable colours as equal; not runnable in CI.
- leftovers for later steps — unused routing-demo.tsx and Mark icon, three unused repo lookups, cover fields still on stand-in art.
- "Last updated" follows the contribution snapshot, not content edits.
- fonts via plain @font-face aren't preloaded; next/font/local would preload with a size-matched fallback.

## Verification

- Task 1: complete (commits c0915e6..0422040, tests: sh -c 'npx tsc --noEmit && npm run lint && npm run build' → ○  (Static)  prerendered as static content)
- Task 2: complete (commits 0422040..5d1d153, tests: sh -c 'npx tsc --noEmit && npm run lint && npm run build' → ○  (Static)  prerendered as static content)
- Task 3: complete (commits 5d1d153..a0f46f5, tests: sh -c 'npx tsc --noEmit && npm run lint && npm run build' → ○  (Static)  prerendered as static content)
- Task 4: complete (commits a0f46f5..ad2f3aa, tests: sh -c 'npx tsc --noEmit && npm run lint && npm run build' → ○  (Static)  prerendered as static content)
- Task 5: complete (commits ad2f3aa..8aa79c6, tests: sh -c 'npx tsc --noEmit && npm run lint && npm run build' → ○  (Static)  prerendered as static content)
- Task 6: complete (commits 8aa79c6..03047ba, tests: sh -c 'npx tsc --noEmit && npm run lint && npm run build' → ○  (Static)  prerendered as static content)
- Task 7: reference vs ours (computed, 1440): name, role, intro, list title, list body, project link, nav, footer, button identical; socials 14px/20px/400 identical (measured separately).
- Task 7: complete (commits 03047ba..8defd0c, tests: sh -c 'npx tsc --noEmit && npm run lint && npm run build' → ○  (Static)  prerendered as static content)
- Intro: checks → scripts/check-intro.js [] (first visit, reload, reduced motion, hash); role checks 1440/390 []; no console errors; tsc+lint+build green.
- Final review: fresh reviewer (opus) on 99f70cc..8defd0c — "Ready to merge: with fixes"; 0 critical, 4 important, 12 minor.
- Final: fixed buttons lose their focus indicator in forced-colors mode — check "a[data-button], [data-arrow-link] outlineStyle solid (all, forced-colors run)" RED→GREEN, role checks 1440/390/forced-colors [] , suite tsc+lint+build green.
- Final: fixed focus rings below 3:1 — check "focus ring contrast is at least 3:1" RED→GREEN; --ring oklch(0.708)→oklch(0.556), buttons use the shared outline.
