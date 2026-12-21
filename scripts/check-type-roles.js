// Text-role checks for the home page. Load this file into the page on the dev
// server (Playwright `page.addScriptTag({ path })`, or paste into DevTools),
// then call `checkTypeRoles()`. It returns a list of failures; [] means every role
// matches docs/superpowers/specs/2026-12-21-portfolio-redesign-design.md.
//
// A role is { selector, styles?, all?, pseudo?, focus?, count? } or
// { name, assert } for a whole-page condition.
globalThis.checkTypeRoles = () => {
  const roles = [
    // Task 1: tokens and page shell
    { selector: "body", styles: { fontFamily: /^Geist/, backgroundColor: "oklch(1 0 0)", color: "oklch(0.145 0 0)" } },
    { selector: "main", styles: { maxWidth: "640px", paddingTop: "56px", paddingBottom: "56px" } },
  ];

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
  const isColour = (value) => typeof value === "string" && /^(oklch|lab|rgb|color)\(/.test(value);
  const sameColour = (a, b) => pixel(a).every((channel, i) => Math.abs(channel - pixel(b)[i]) <= 2);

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
