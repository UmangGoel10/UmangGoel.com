// Behaviour checks for the first-visit intro (spec inventory item 8).
// Run with Playwright: pass this function a `page` whose context can open new
// tabs (each new tab has fresh sessionStorage), e.g. via the Playwright MCP
// `browser_run_code` tool. Returns a list of failures; [] means it behaves.
export async function checkIntro(page) {
  const url = "http://127.0.0.1:3100/";
  const context = page.context();
  const failures = [];
  const expect = (ok, message) => { if (!ok) failures.push(message); };
  const overlayPresent = (tab) => tab.evaluate(() => Boolean(document.querySelector("[data-intro-greeting], [data-intro-identity], [data-intro-backdrop]")) || getComputedStyle(document.querySelector("[data-intro-cover]") ?? document.body).display === "block" && Boolean(document.querySelector("[data-intro-cover]")));

  // 1. First visit: greetings cycle, then "I'm Umang", then the page, with scroll locked meanwhile.
  const first = await context.newPage();
  await first.setViewportSize({ width: 1440, height: 900 });
  await first.goto(url, { waitUntil: "commit" });
  const greeting = await first.waitForSelector("[data-intro-greeting]", { timeout: 2000 }).catch(() => null);
  expect(greeting, "first visit: no greeting appeared");
  const firstWord = greeting ? (await greeting.textContent())?.trim() : null;
  expect(firstWord === "Hello", `first visit: first greeting was ${firstWord}`);
  expect(await first.evaluate(() => getComputedStyle(document.documentElement).overflow === "hidden" || getComputedStyle(document.body).overflow === "hidden"), "first visit: scroll not locked during intro");
  await first.waitForTimeout(600);
  const laterWord = (await first.locator("[data-intro-greeting]").textContent().catch(() => null))?.trim();
  expect(laterWord && laterWord !== "Hello", `first visit: greeting did not change (still ${laterWord})`);
  const identity = await first.waitForSelector("[data-intro-identity]", { timeout: 2500 }).catch(() => null);
  expect(identity && /I.m\s*Umang/.test((await identity.textContent()) ?? ""), "first visit: no \"I'm Umang\" moment");
  await first.waitForTimeout(2200);
  const settled = await first.evaluate(() => ({
    overlay: Boolean(document.querySelector("[data-intro-greeting], [data-intro-identity], [data-intro-backdrop]")),
    cover: document.documentElement.dataset.intro ?? null,
    scrollLocked: getComputedStyle(document.documentElement).overflow === "hidden" || getComputedStyle(document.body).overflow === "hidden",
    name: document.querySelector("#about h1")?.textContent?.replace(/\s+/g, " ").trim(),
    avatar: document.querySelector("#about img")?.getBoundingClientRect().width,
  }));
  expect(!settled.overlay && !settled.cover, "first visit: intro overlay still present after 4.5s");
  expect(!settled.scrollLocked, "first visit: scroll still locked after intro");
  expect(settled.name === "Umang Goel" && settled.avatar === 60, `first visit: profile not in place (${settled.name}, ${settled.avatar}px)`);

  // 2. Same tab, reload: no intro again this session.
  await first.reload();
  await first.waitForTimeout(150);
  expect(!(await overlayPresent(first)), "reload in same session: intro played again");
  await first.close();

  // 3. Reduced motion: no intro.
  const reduced = await context.newPage();
  await reduced.emulateMedia({ reducedMotion: "reduce" });
  await reduced.goto(url);
  await reduced.waitForTimeout(300);
  expect(!(await overlayPresent(reduced)), "reduced motion: intro played");
  await reduced.close();

  // 4. Deep link with a hash: no intro, so the visitor lands where the link points.
  const deepLink = await context.newPage();
  await deepLink.goto(`${url}#projects`);
  await deepLink.waitForTimeout(300);
  expect(!(await overlayPresent(deepLink)), "hash deep link: intro played");
  await deepLink.close();

  return failures;
}
