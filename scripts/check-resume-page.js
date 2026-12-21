// Checks for the /resume page. Load into the page on the dev server
// (Playwright `page.addScriptTag({ path })`, or paste into DevTools), then
// `await checkResumePage()`. Resolves to a list of failures; [] means it passes.
globalThis.checkResumePage = async () => {
  const failures = [];
  const expect = (ok, message) => { if (!ok) failures.push(message); };
  const style = (selector) => { const el = document.querySelector(selector); return el ? getComputedStyle(el) : null; };

  const title = document.querySelector("main h1");
  expect(title?.textContent.trim() === "résumé.", `title is "${title?.textContent.trim()}", expected "résumé."`);
  expect(/^"Plus Jakarta Sans"/.test(style("main h1")?.fontFamily ?? "") && style("main h1")?.fontStyle === "italic", "title is not the italic section-title face");

  const ids = [...document.querySelectorAll("main section[id]")].map((section) => section.id).join(",");
  expect(ids === "resume,education,experience,projects,skills,awards,scholarship,leadership,teaching", `sections are ${ids}`);

  const download = document.querySelector('main a[download][href="/umang-goel-resume.pdf"]');
  expect(download, "no Download PDF link");
  const view = document.querySelector('main a[href="/umang-goel-resume.pdf"][target="_blank"]:not([download])');
  expect(view, "no View PDF link that opens in a new tab");
  const pdf = await fetch("/umang-goel-resume.pdf", { method: "HEAD" });
  expect(pdf.ok && /application\/pdf/.test(pdf.headers.get("content-type") ?? ""), `PDF not served (${pdf.status} ${pdf.headers.get("content-type")})`);

  const text = document.querySelector("main")?.textContent ?? "";
  for (const fact of ["9.48", "GenQuery Technology Services", "DaSH Lab", "RouterRL", "Legal Document OCR", "ICPC Regionals 2026", "JEE Advanced", "Teaching Assistant", "AI Vertical Head"]) {
    expect(text.includes(fact), `résumé is missing "${fact}"`);
  }

  expect(document.querySelector('header a[href="/resume"][aria-label="Résumé"]'), "header has no résumé link");
  expect(!document.querySelector("header nav a[aria-current]"), "a home-page nav link is marked current on /resume");
  expect(!document.querySelector("[data-intro-sheet]") && !document.documentElement.dataset.intro, "intro plays on /resume");
  expect(document.documentElement.scrollWidth <= document.documentElement.clientWidth, "page scrolls sideways");

  const entryTitle = style("#experience h3");
  expect(entryTitle?.fontSize === "16px" && entryTitle?.fontWeight === "400", "entry titles are not 16px regular");
  const bullet = style("#experience li");
  expect(bullet?.fontSize === "14px", "bullets are not 14px");
  return failures;
};
