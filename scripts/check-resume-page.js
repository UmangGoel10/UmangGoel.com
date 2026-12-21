// Checks for the /resume page: the PDF itself, embedded for viewing only.
// Load into the page on the dev server (Playwright `page.addScriptTag({ path })`,
// or paste into DevTools), then `await checkResumePage()`. Resolves to a list
// of failures; [] means it passes.
globalThis.checkResumePage = async () => {
  const failures = [];
  const expect = (ok, message) => { if (!ok) failures.push(message); };

  const title = document.querySelector("main h1");
  expect(title?.textContent.trim() === "résumé.", `title is "${title?.textContent.trim()}", expected "résumé."`);
  const titleStyle = title ? getComputedStyle(title) : null;
  expect(/^"Plus Jakarta Sans"/.test(titleStyle?.fontFamily ?? "") && titleStyle?.fontStyle === "italic", "title is not the italic section-title face");

  // The PDF's page, rendered as vector art from the PDF itself: sharp at any zoom,
  // no viewer toolbar, and the same in every browser (Chrome on Android cannot
  // show PDFs inline). Run in a fresh browser context: a reused one can scroll.
  const page = document.querySelector('main img[src="/umang-goel-resume.svg"]');
  expect(page, "résumé page image missing");
  const box = page?.getBoundingClientRect();
  expect(box && Math.abs(box.height / box.width - 792 / 612) < 0.02, `résumé is not letter-shaped (${box?.width}×${box?.height})`);
  expect(page?.complete && page.naturalWidth > 0, "résumé image did not load");
  expect((page?.getAttribute("alt") ?? "").length > 40, "résumé image has no real description");
  const pdf = await fetch("/umang-goel-resume.pdf", { method: "HEAD" });
  expect(pdf.ok && /application\/pdf/.test(pdf.headers.get("content-type") ?? ""), `PDF not served (${pdf.status})`);
  // Screen readers can still reach the text, through the PDF.
  const readable = document.querySelector('main a.sr-only[href="/umang-goel-resume.pdf"]');
  expect(readable, "no screen-reader link to the PDF text");
  const startY = scrollY;
  await new Promise((resolve) => setTimeout(resolve, 1500));
  expect(scrollY === startY, `page scrolled by itself (${startY} → ${scrollY})`);

  // View only: no download button, and no typed-out copy of the résumé.
  expect(!document.querySelector("main a[download]"), "page still offers a download button");
  expect(document.querySelectorAll("main section").length === 1, "page still lists the résumé sections");

  expect(document.querySelector('header a[href="/resume"][aria-label="Résumé"]'), "header has no résumé link");
  expect(!document.querySelector("header nav a[aria-current]"), "a home-page nav link is marked current on /resume");
  expect(!document.querySelector("[data-intro-sheet]") && !document.documentElement.dataset.intro, "intro plays on /resume");
  expect(document.documentElement.scrollWidth <= document.documentElement.clientWidth, "page scrolls sideways");
  return failures;
};
