// Behaviour checks for the first-visit intro: orange greetings that roll
// upward, then a grey sheet that lifts upward with a curved edge (after
// mohanx.in), slightly faster than the original.
// Run with Playwright: pass this function a `page` whose context can open new
// tabs (each new tab has fresh sessionStorage), e.g. via the Playwright MCP
// `browser_run_code` tool. Returns a list of failures; [] means it behaves.
export async function checkIntro(page, baseURL = "http://127.0.0.1:3100") {
  const url = `${baseURL}/`;
  const context = page.context();
  const failures = [];
  const expect = (ok, message) => { if (!ok) failures.push(message); };
  const overlayPresent = (tab) => tab.evaluate(() => {
    const cover = document.querySelector("[data-intro-cover]");
    return Boolean(document.querySelector("[data-intro-greeting], [data-intro-sheet]")) || Boolean(cover && getComputedStyle(cover).display === "block");
  });
  const currentWord = (tab) => tab.evaluate(() => [...document.querySelectorAll("[data-intro-word]")].at(-1)?.textContent?.trim() ?? null);

  // 1. First visit.
  const first = await context.newPage();
  await first.setViewportSize({ width: 1440, height: 900 });
  await first.goto(url, { waitUntil: "commit" });
  const greeting = await first.waitForSelector("[data-intro-word]", { timeout: 2000 }).catch(() => null);
  const shownAt = Date.now();
  expect(greeting, "first visit: no greeting appeared");
  expect((await currentWord(first)) === "Hello", "first visit: first greeting is not Hello");
  // Orange words, like mohanx.in (Tailwind orange-500).
  const orange = await first.evaluate(() => {
    const word = [...document.querySelectorAll("[data-intro-word]")].at(-1);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context2d = canvas.getContext("2d");
    const pixel = (value) => { context2d.clearRect(0, 0, 1, 1); context2d.fillStyle = "#000"; context2d.fillStyle = value; context2d.fillRect(0, 0, 1, 1); return [...context2d.getImageData(0, 0, 1, 1).data]; };
    const a = pixel(getComputedStyle(word).color), b = pixel("oklch(0.705 0.213 47.604)");
    return a.every((channel, i) => Math.abs(channel - b[i]) <= 3);
  });
  expect(orange, "first visit: greeting is not orange");
  // The name stays in the page under the intro, for search engines and screen readers.
  expect(await first.evaluate(() => document.querySelector("#about h1")?.textContent?.replace(/\s+/g, " ").trim() === "Umang Goel"), "first visit: profile name missing during intro");
  expect(await first.evaluate(() => getComputedStyle(document.documentElement).overflow === "hidden" || getComputedStyle(document.body).overflow === "hidden"), "first visit: scroll not locked during intro");
  await first.waitForTimeout(600);
  const laterWord = await currentWord(first);
  expect(laterWord && laterWord !== "Hello", `first visit: greeting did not change (still ${laterWord})`);
  // Words roll upward: the entering word starts below its resting place.
  const rollsUp = await first.waitForFunction(() => {
    const word = [...document.querySelectorAll("[data-intro-word]")].at(-1);
    const y = word ? new DOMMatrixReadOnly(getComputedStyle(word).transform).m42 : 0;
    return y > 2;
  }, null, { timeout: 1500, polling: "raf" }).then(() => true, () => false);
  expect(rollsUp, "first visit: greetings do not enter from below");
  // The sheet lifts upward.
  const lifted = await first.waitForFunction(() => {
    const sheet = document.querySelector("[data-intro-sheet]");
    return sheet ? new DOMMatrixReadOnly(getComputedStyle(sheet).transform).m42 < -40 : false;
  }, null, { timeout: 3500, polling: "raf" }).then(() => true, () => false);
  expect(lifted, "first visit: sheet did not lift upward");
  await first.waitForFunction(() => !document.querySelector("[data-intro-sheet]"), null, { timeout: 3500 }).catch(() => null);
  const duration = Date.now() - shownAt;
  expect(duration <= 3000, `first visit: intro took ${duration}ms (slightly fast means at most 3s)`);
  const settled = await first.evaluate(() => ({
    overlay: Boolean(document.querySelector("[data-intro-greeting], [data-intro-sheet]")),
    cover: document.documentElement.dataset.intro ?? null,
    scrollLocked: getComputedStyle(document.documentElement).overflow === "hidden" || getComputedStyle(document.body).overflow === "hidden",
    avatar: document.querySelector("#about img")?.getBoundingClientRect().width,
  }));
  expect(!settled.overlay && !settled.cover, "first visit: intro still present after it should have finished");
  expect(!settled.scrollLocked, "first visit: scroll still locked after intro");
  expect(settled.avatar === 60, `first visit: profile photo not in place (${settled.avatar}px)`);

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
