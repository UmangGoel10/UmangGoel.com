// Text-role checks for the home page. Load this file into the page on the dev
// server (Playwright `page.addScriptTag({ path })`, or paste into DevTools),
// then call `checkTypeRoles()`. Mark the intro as seen first
// (sessionStorage "home-intro-started" = "true"), or the profile is mid-animation. It returns a list of failures; [] means every role
// matches docs/superpowers/specs/2026-12-21-portfolio-redesign-design.md.
//
// A role is { selector, styles?, all?, pseudo?, focus?, count? } or
// { name, assert } for a whole-page condition.
globalThis.checkTypeRoles = () => {
  // Colours are compared as rendered pixels: the build may serialise oklch()
  // as an equivalent lab(), so comparing strings would test the serialiser.
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const pixel = (value) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = "#000";
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    return [...context.getImageData(0, 0, 1, 1).data];
  };
  const isColour = (value) => typeof value === "string" && /^(oklch|oklab|lab|rgba?|color|color-mix)\(/.test(value);
  const sameColour = (a, b) => pixel(a).every((channel, i) => Math.abs(channel - pixel(b)[i]) <= 2);
  const luminance = (value) => {
    const [r, g, b] = pixel(value).slice(0, 3).map((channel) => {
      const c = channel / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (high + 0.05) / (low + 0.05);
  };

  const roles = [
    // Section order and names (Umang's order, 2026-12-21).
    { name: "sections in order: about, projects, experience, achievements, github, stack, socials", assert: () => [...document.querySelectorAll("main > section")].map((section) => section.id).join(",") === "about,projects,experience,achievements,github,stack,socials" },
    { name: "contributions section is titled github.", assert: () => document.querySelector("#github h2")?.textContent.trim() === "github." },
    { name: "header extras link points at the github section", assert: () => Boolean(document.querySelector('header nav a[href="/#github"]')) },
    { name: "header links to the résumé page", assert: () => Boolean(document.querySelector('header a[href="/resume"][aria-label="Résumé"]')) },
    // The intro carries the credentials and a smooth pointer to the résumé page.
    { name: "intro mentions credentials", assert: () => { const text = [...document.querySelectorAll("#about p.intro")].map((p) => p.textContent).join(" "); return /BITS Pilani, Goa/.test(text) && /ICPC/.test(text) && /Developers’ Society/.test(text) && /merit scholarship/.test(text); } },
    { name: "intro links to the résumé page", assert: () => Boolean(document.querySelector('#about p.intro a[href="/resume"]')) },

    // Task 1: tokens and page shell
    { selector: "body", styles: { fontFamily: /^Geist/, backgroundColor: "oklch(1 0 0)", color: "oklch(0.145 0 0)" } },
    { selector: "main", styles: { maxWidth: "640px", paddingTop: "56px", paddingBottom: "56px" } },

    // Task 2: shared text pieces
    { selector: "section h2", all: true, styles: { fontFamily: /^"Plus Jakarta Sans"/, fontSize: "20px", fontStyle: "italic", fontWeight: "500", lineHeight: "28px", color: "oklch(0.205 0 0)" } },
    // inline-flex computes to "flex" inside a flex row (blockification), so either is right.
    { selector: "[data-arrow-link]", all: true, styles: { display: /^(inline-)?flex$/, columnGap: "2px", color: "oklch(0.556 0 0)" } },
    { selector: "[data-arrow-link]", pseudo: "::after", all: true, styles: { height: "1.5px", width: "0px", bottom: "-2px", transitionDuration: "0.3s" } },
    { selector: "#about a[data-button]", all: true, styles: { height: "32px", fontSize: "14px", fontWeight: "500", borderTopLeftRadius: "10px" } },
    { selector: "#projects a[data-button]", styles: { height: "28px", fontSize: "12.8px", fontWeight: "500" } },
    // Review Focus 3: keyboard focus is visible on links and buttons
    // Every link and button gets a solid 2px outline (also painted in forced-colors mode)...
    { selector: "a[data-button], [data-arrow-link]", all: true, focus: true, styles: { outlineStyle: "solid", outlineWidth: "2px" } },
    // ...whose colour has at least 3:1 contrast with the page (WCAG 1.4.11).
    {
      name: "focus ring contrast is at least 3:1",
      assert: () => [...document.querySelectorAll("a[data-button], [data-arrow-link]")].every((el) => {
        el.focus({ focusVisible: true });
        const ring = getComputedStyle(el).outlineColor;
        el.blur();
        return contrast(ring, getComputedStyle(document.body).backgroundColor) >= 3;
      }),
    },

    // Task 3: header, intro, footer
    { selector: "header nav a", all: true, styles: { fontSize: "14px", fontWeight: "400" } },
    { selector: "header", styles: { maxWidth: "640px", paddingTop: "40px", paddingLeft: "16px" } },
    { selector: "#about h1", styles: { fontFamily: /^Geist/, fontSize: "24px", fontWeight: "600", lineHeight: "33px", letterSpacing: "-0.6px", color: "oklch(0.205 0 0)" } },
    { selector: "#about [data-role='role']", styles: { fontSize: "16px", lineHeight: "22px", color: "oklch(0.556 0 0)" } },
    { selector: "#about p.intro", styles: { fontSize: "14px", lineHeight: "24px", color: "oklch(0.556 0 0)" } },
    { selector: "#about p.intro a", all: true, styles: { fontWeight: "500", color: "oklch(0.145 0 0)", textDecorationLine: "underline" } },
    { selector: "#about img", styles: { width: "60px", height: "60px", borderTopLeftRadius: /^(50%|[\d.]+e\+\d+px|9999px)$/ } },
    { selector: "footer p", all: true, styles: { fontSize: "12px", lineHeight: "16px", color: "oklch(0.556 0 0)" } },

    // Task 4: performance (contributions)
    { selector: "#github [data-level]", all: true, styles: { width: "11px", height: "11px", borderTopLeftRadius: "2px" } },
    { selector: "#github [data-level='0']", styles: { backgroundColor: "oklch(0.556 0 0 / 0.05)" } },
    { selector: "#github [data-level='4']", styles: { backgroundColor: "oklch(0.556 0 0 / 0.8)" } },
    { selector: "#github [data-role='total']", styles: { fontSize: "14px", color: "oklch(0.556 0 0)" } },
    // Review Focus 2: the calendar scrolls inside its own region on a phone
    { selector: "#github [role='region']", styles: { overflowX: "auto" } },
    // Review Focus 1: nothing makes the page scroll sideways
    { name: "no horizontal page overflow", assert: () => document.documentElement.scrollWidth <= window.innerWidth },

    // Task 5: lists and socials
    { selector: "#projects h3, #experience h3, #achievements h3", all: true, styles: { fontSize: "16px", fontWeight: "400", lineHeight: "24px", color: "oklch(0.205 0 0)" } },
    { selector: "#projects [data-role='body'], #experience [data-role='body'], #achievements [data-role='body']", all: true, styles: { fontSize: "14px", lineHeight: "20px", color: "oklch(0.556 0 0)" } },
    { selector: "#projects [data-arrow-link]", all: true, styles: { fontSize: "12px" } },
    { selector: "#socials [data-arrow-link]", all: true, styles: { fontSize: "14px" } },
    { selector: "#experience [data-role='dates']", all: true, styles: { fontSize: "14px", fontVariantNumeric: "tabular-nums", color: "oklch(0.556 0 0)" } },
    // Stack, after the reference's uses page: "01 Languages" labels and grey mono chips with logos.
    { selector: "#stack [data-role='category']", all: true, styles: { fontSize: "14px", color: "oklch(0.556 0 0)" } },
    { selector: "#stack [data-role='index']", all: true, styles: { fontFamily: /^"Geist Mono"/ } },
    { name: "stack categories are numbered 01, 02, ...", assert: () => [...document.querySelectorAll("#stack [data-role='index']")].every((el, i) => el.textContent.trim() === String(i + 1).padStart(2, "0")) && document.querySelectorAll("#stack [data-role='index']").length === 4 },
    { selector: "#stack [data-chip]", all: true, styles: { fontFamily: /^"Geist Mono"/, fontSize: "12px", fontWeight: "500", height: "20px", backgroundColor: "oklch(0.97 0 0)" } },
    { selector: "#stack [data-chip] svg", all: true, styles: { width: "12px", height: "12px" } },
    { name: "every stack tool has a logo", assert: () => document.querySelectorAll("#stack [data-chip]").length === 16 && document.querySelectorAll("#stack [data-chip] svg").length === 16 },
    // Socials show logos in their brand colours.
    { selector: "#socials svg[data-brand]", all: true, styles: { width: "16px", height: "16px" } },
    { selector: "#socials svg[data-brand='github']", styles: { fill: "rgb(24, 23, 23)" } },
    { selector: "#socials svg[data-brand='linkedin']", styles: { fill: "rgb(10, 102, 194)" } },
    { selector: "#socials svg[data-brand='gmail']", styles: { fill: "rgb(234, 67, 53)" } },
    { selector: "#socials svg[data-brand='codeforces'] path:nth-child(2)", styles: { fill: "rgb(31, 138, 203)" } },
    // Review Focus 5: a project without a repository shows no empty link slot
    {
      name: "Campus Street View row exists without a link",
      assert: () => {
        const row = document.querySelector("#projects [data-project='Campus Street View']");
        return Boolean(row) && !row.querySelector("[data-arrow-link]") && !row.querySelector("[data-role='links']");
      },
    },
    // Review Focus 4: with reduced motion the arrow links change instantly (run with reduced motion emulated)
    {
      name: "reduced motion: arrow links have no transition",
      assert: () => {
        const links = [...document.querySelectorAll("[data-arrow-link]")];
        if (links.length === 0) return false;
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
        return links.every((el) => getComputedStyle(el).transitionProperty === "none" && getComputedStyle(el, "::after").transitionProperty === "none");
      },
    },
  ];

  const failures = [];
  for (const role of roles) {
    if (role.assert) {
      if (!role.assert()) failures.push(`${role.name}: failed`);
      continue;
    }
    const matches = [...document.querySelectorAll(role.selector)];
    if (role.count !== undefined) {
      if (matches.length !== role.count) failures.push(`${role.selector}: expected ${role.count} matches, found ${matches.length}`);
      continue;
    }
    if (matches.length === 0) {
      failures.push(`${role.selector}: not found`);
      continue;
    }
    for (const element of role.all ? matches : matches.slice(0, 1)) {
      if (role.focus) element.focus({ focusVisible: true });
      const computed = getComputedStyle(element, role.pseudo ?? null);
      for (const [property, expected] of Object.entries(role.styles ?? {})) {
        const actual = computed[property];
        const ok = expected instanceof RegExp
          ? expected.test(actual)
          : isColour(expected) && isColour(actual) ? sameColour(expected, actual) : actual === expected;
        if (!ok) failures.push(`${role.selector}${role.pseudo ?? ""} ${property}: expected ${expected}, got ${actual}`);
      }
      if (role.focus) element.blur();
    }
  }
  return failures;
};
