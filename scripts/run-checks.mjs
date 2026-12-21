// `npm test`: runs every browser check against a production build, in the
// installed Google Chrome, headless (no window, no browser download).
//
//   npm test                     build, start `next start` on TEST_PORT (3210), check, stop
//   TEST_URL=http://... npm test  skip the server and check a running site instead
//
// Exits 1 if any check fails.

import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { checkIntro } from "./check-intro.mjs";
import { checkPreviews } from "./check-previews.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const script = (name) => fileURLToPath(new URL(name, import.meta.url));
const port = Number(process.env.TEST_PORT ?? 3210);
const baseURL = (process.env.TEST_URL ?? `http://127.0.0.1:${port}`).replace(/\/$/, "");

async function waitForServer(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // Not up yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  throw new Error(`No server answered at ${url} within ${timeoutMs / 1000}s`);
}

function stopServer(server) {
  if (!server?.pid) return;
  try {
    process.kill(-server.pid, "SIGTERM");
  } catch {
    // Already gone.
  }
}

async function startServer() {
  if (process.env.TEST_URL) return null;
  // Its own process group, so stopping it also stops anything it started.
  const server = spawn(fileURLToPath(new URL("../node_modules/.bin/next", import.meta.url)), ["start", "-p", String(port)], {
    cwd: root,
    detached: true,
    stdio: ["ignore", "ignore", "pipe"],
  });
  let stderr = "";
  server.stderr.on("data", (chunk) => (stderr += chunk));
  try {
    await waitForServer(`${baseURL}/`, 30_000);
  } catch (error) {
    stopServer(server);
    throw new Error(`${error.message}\n${stderr.trim()}`);
  }
  return server;
}

// Load one of the in-page check scripts into a fresh page and call its function.
async function inPage(browser, { path, file, call, width = 1440, context: options = {}, introSeen = true }) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, ...options });
  try {
    const page = await context.newPage();
    if (introSeen) await page.addInitScript(() => sessionStorage.setItem("home-intro-started", "true"));
    await page.goto(`${baseURL}${path}`);
    await page.waitForTimeout(1200);
    await page.addScriptTag({ path: script(file) });
    return [...new Set(await page.evaluate(call))];
  } finally {
    await context.close();
  }
}

const roles = (width, extra = {}) => ({ path: "/", file: "check-type-roles.js", call: "checkTypeRoles()", width, ...extra });
const resume = (width) => ({ path: "/resume", file: "check-resume-page.js", call: "checkResumePage()", width });

const checks = [
  ["home text roles, 1440px", (browser) => inPage(browser, roles(1440))],
  ["home text roles, 390px", (browser) => inPage(browser, roles(390))],
  ["home text roles, reduced motion", (browser) => inPage(browser, roles(1440, { context: { reducedMotion: "reduce" } }))],
  [
    // Forced colours replace the palette, so only focus visibility is checked there.
    "focus rings, forced colours",
    async (browser) => (await inPage(browser, roles(1440, { context: { forcedColors: "active" } }))).filter((line) => /outline|focus/.test(line)),
  ],
  ["résumé page, 1440px", (browser) => inPage(browser, resume(1440))],
  ["résumé page, 390px", (browser) => inPage(browser, resume(390))],
  ["first-visit intro", async (browser) => {
    const context = await browser.newContext();
    try {
      return await checkIntro(await context.newPage(), baseURL);
    } finally {
      await context.close();
    }
  }],
  ["link previews", async (browser) => {
    const context = await browser.newContext();
    try {
      return await checkPreviews(await context.newPage(), baseURL);
    } finally {
      await context.close();
    }
  }],
];

let server;
let browser;
let failed = 0;
try {
  server = await startServer();
  browser = await chromium.launch({ channel: "chrome", headless: true });
  console.log(`Checking ${baseURL} in headless Chrome ${browser.version()}\n`);
  for (const [name, run] of checks) {
    const started = Date.now();
    let failures;
    try {
      failures = await run(browser);
    } catch (error) {
      failures = [`crashed: ${error.message.split("\n")[0]}`];
    }
    const seconds = ((Date.now() - started) / 1000).toFixed(1);
    if (failures.length === 0) {
      console.log(`  ✓ ${name} (${seconds}s)`);
    } else {
      failed += 1;
      console.log(`  ✗ ${name} (${seconds}s)`);
      for (const failure of failures) console.log(`      - ${failure}`);
    }
  }
  console.log(`\n${checks.length - failed} of ${checks.length} checks passed.`);
} catch (error) {
  console.error(`Could not run the checks: ${error.message}`);
  failed = 1;
} finally {
  await browser?.close();
  stopServer(server);
}
process.exit(failed ? 1 : 0);
