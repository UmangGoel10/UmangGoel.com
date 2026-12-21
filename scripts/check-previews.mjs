// Behaviour checks for link previews (hover cards), after aniketpawar.com.
// Run with Playwright: pass this function a `page` whose browser can open a
// fresh context, e.g. via the Playwright MCP `browser_run_code` tool. Returns
// a list of failures; [] means it behaves.
export async function checkPreviews(page, baseURL = "http://127.0.0.1:3100") {
  const failures = [];
  const expect = (ok, message) => { if (!ok) failures.push(message); };
  const context = await page.context().browser().newContext({ viewport: { width: 1440, height: 900 } });
  const tab = await context.newPage();
  await tab.addInitScript(() => sessionStorage.setItem("home-intro-started", "true"));
  await tab.goto(`${baseURL}/`);
  // The site scrolls smoothly; turn that off here so links are measured where they settle.
  await tab.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });
  await tab.waitForTimeout(1200);

  const card = () => tab.locator("[data-preview-card]");
  const away = async () => { await tab.mouse.move(5, 5); await tab.waitForTimeout(700); };
  // Centre the link, then move the pointer onto it, as a person would. (Playwright's
  // hover() scrolls mid-move, which can drag other links under the pointer.)
  const pointAt = async (locator) => {
    await locator.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await tab.waitForTimeout(150);
    const box = await locator.boundingBox();
    await tab.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  };

  // 1. Prose link in the intro: opens almost at once, below the link.
  const bits = tab.locator("#about p.intro a", { hasText: "BITS Pilani, Goa" });
  await pointAt(bits);
  await tab.waitForTimeout(350);
  expect(await card().isVisible().catch(() => false), "intro: BITS link shows no preview");
  if (await card().isVisible().catch(() => false)) {
    expect((await card().getAttribute("data-side")) === "bottom", "intro: preview is not below the link");
    expect(Math.round((await card().boundingBox()).width) === 320, "intro: preview is not 320px wide");
    expect(/bits-pilani\.ac\.in/.test(await card().innerText()), "intro: preview does not show the host");
    expect((await bits.getAttribute("data-popup-open")) !== null, "intro: link not marked open while previewing");
  }
  await away();
  expect(!(await card().isVisible().catch(() => false)), "intro: preview stays after the pointer leaves");

  // 2. The résumé link previews the résumé page itself.
  await pointAt(tab.locator('#about p.intro a[href="/resume"]'));
  await tab.waitForTimeout(350);
  expect(/Résumé/.test(await card().innerText().catch(() => "")), "résumé: preview has no title");
  const resumeImage = card().locator('img[src*="resume-preview"]');
  expect(await resumeImage.evaluate((img) => img.complete && img.naturalWidth > 0).catch(() => false), "résumé: preview image did not load");
  await away();

  // 3. Project GitHub link: opens after the default delay, underline stays drawn while open.
  const projectLink = tab.locator("#projects [data-project='Tessera'] [data-arrow-link]");
  await pointAt(projectLink);
  await tab.waitForTimeout(250);
  expect(!(await card().isVisible().catch(() => false)), "project: preview opened before the hover delay");
  await tab.waitForTimeout(700);
  expect(/Tessera/i.test(await card().innerText().catch(() => "")), "project: Tessera preview missing");
  await tab.mouse.move(5, 5);
  await tab.waitForTimeout(120);
  const underline = await projectLink.evaluate((el) => [getComputedStyle(el, "::after").width, el.getBoundingClientRect().width]);
  expect(Math.abs(parseFloat(underline[0]) - underline[1]) < 1, `project: underline not full while the preview is closing (${underline})`);
  await away();

  // 4. Socials: previews open to the right; email has none.
  await pointAt(tab.locator("#socials a", { hasText: "Umang Goel" }));
  await tab.waitForTimeout(950);
  expect(/linkedin\.com/.test(await card().innerText().catch(() => "")), "socials: LinkedIn preview missing");
  expect((await card().getAttribute("data-side").catch(() => null)) === "right", "socials: preview does not open to the right");
  await away();
  await pointAt(tab.locator('#socials a[href^="mailto:"]'));
  await tab.waitForTimeout(950);
  expect(!(await card().isVisible().catch(() => false)), "socials: email shows a preview");
  await away();

  // 5. The card is itself a link to the same place.
  await pointAt(tab.locator("#socials a", { hasText: "@UmangGoel10" }));
  await tab.waitForTimeout(950);
  expect((await card().locator("a").first().getAttribute("href").catch(() => null)) === "https://github.com/UmangGoel10", "socials: card does not link to GitHub");

  await context.close();
  return failures;
}
