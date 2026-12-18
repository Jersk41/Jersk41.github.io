// Simple accessibility and deep-link audit against the built site (dist/), served like GitHub Pages.
// Needs: bun run build first. Browser: playwright's chromium, or PW_CHROMIUM=/path/to/chrome.
import { spawn } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { allRoutes } from "../src/lib/routes";

const PORT = 4173;
const base = `http://localhost:${PORT}`;

const slugs = [...new Set(["en", "id"].flatMap((l) => readdirSync(join(import.meta.dir, "..", "src/content/case-studies", l)).map((f) => f.replace(/\.md$/, ""))))];
const routes = allRoutes(slugs);

const server = spawn("node", ["scripts/serve-dist.mjs"], { env: { ...process.env, PORT: String(PORT) }, stdio: "ignore" });
const failures: string[] = [];
const pending: string[] = [];
const fail = (m: string) => failures.push(m);
// Public build: no pending markers allowed. EXPECT_PENDING=1 is for a VITE_SHOW_PENDING=1 build; it only collects them.
const expectPending = process.env.EXPECT_PENDING === "1";

async function waitUp() {
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(base + "/");
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error("static server did not start");
}

try {
  await waitUp();
  const sm = await (await fetch(base + "/sitemap.xml")).text();
  if (!sm.includes("https://japarsidik.my.id/id/projects/") || sm.includes("github.io")) fail("sitemap.xml missing routes or has wrong domain");
  if (!(await (await fetch(base + "/robots.txt")).text()).includes("https://japarsidik.my.id/sitemap.xml")) fail("robots.txt does not point at the sitemap");
  const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined, args: ["--no-sandbox"] });
  // Header is at most two rows on a phone: name and language on the first, nav on the second.
  for (const hp of ["/", "/id/"]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: "en-US" });
    const page = await ctx.newPage();
    await page.goto(base + hp, { waitUntil: "networkidle" });
    const top = (sel: string) => page.locator(sel).first().evaluate((e) => e.getBoundingClientRect().top);
    const nameTop = await top("header > div > a");
    const navTop = await top("header nav");
    const langTop = await top("header ul");
    if (!(navTop > nameTop + 8) || Math.abs(langTop - nameTop) > 4) fail(`mobile header on ${hp} is not two rows (name ${nameTop}, lang ${langTop}, nav ${navTop})`);
    await ctx.close();
  }
  for (const viewport of [{ width: 360, height: 740 }, { width: 1280, height: 800 }]) {
    const ctx = await browser.newContext({ viewport, locale: "en-US" });
    const page = await ctx.newPage();
    const consoleErrors: string[] = [];
    let expect404 = false;
    page.on("console", (m) => m.type() === "error" && !expect404 && consoleErrors.push(m.text()));
    page.on("pageerror", (e) => consoleErrors.push(String(e)));

    for (const r of routes) {
      const tag = `${r.path} @${viewport.width}`;
      const res = await page.goto(base + r.path, { waitUntil: "networkidle" });
      if (res?.status() !== 200) fail(`${tag}: direct visit returned ${res?.status()}`);
      const res2 = await page.reload({ waitUntil: "networkidle" });
      if (res2?.status() !== 200) fail(`${tag}: reload returned ${res2?.status()}`);

      if ((await page.locator("h1").count()) !== 1) fail(`${tag}: expected exactly one h1`);
      if ((await page.locator("html").getAttribute("lang")) !== r.lang) fail(`${tag}: wrong <html lang>`);
      const hreflangs = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => e.getAttribute("hreflang")).sort());
      if (hreflangs.join() !== "en,id,x-default") fail(`${tag}: hreflang set is ${hreflangs.join()}`);
      if ((await page.locator('link[rel="canonical"]').count()) !== 1) fail(`${tag}: need exactly one canonical`);
      const pend = await page.locator("[data-pending]").allTextContents();
      if (!expectPending && pend.length > 0) fail(`${tag}: ${pend.length} pending marker(s) in the public build`);
      if (viewport.width === 1280) pending.push(...pend.map((x) => `${r.path} ${x}`));
      if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)) fail(`${tag}: horizontal overflow`);

      const heads = await page.locator("h1,h2,h3").evaluateAll((els) => els.map((e) => Number(e.tagName[1])));
      heads.forEach((h, i) => i > 0 && h - heads[i - 1] > 1 && fail(`${tag}: heading level jumps ${heads[i - 1]} to ${h}`));

      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      for (const v of axe.violations) fail(`${tag}: axe ${v.id} (${v.impact}) on ${v.nodes.length} node(s): ${v.nodes[0]?.target.join(" ")}`);
    }

    // Unknown paths: 404 status, not-found page, no canonical
    expect404 = true;
    for (const p of ["/nope/", "/id/nope/", "/case-studies/missing/"]) {
      const res = await page.goto(base + p, { waitUntil: "networkidle" });
      if (res?.status() !== 404) fail(`${p}: expected 404, got ${res?.status()}`);
      if ((await page.locator("h1").count()) !== 1) fail(`${p}: not-found page has no h1`);
    }

    expect404 = false;
    // Language switch keeps the page and works from the nav
    await page.goto(base + "/projects/", { waitUntil: "networkidle" });
    await page.locator('header a[hreflang="id"]').click();
    await page.waitForURL(/\/id\/projects\/?$/);
    await page.waitForFunction(() => document.documentElement.lang === "id", null, { timeout: 5000 }).catch(() => fail(`language switch did not set lang=id @${viewport.width}`));

    // Whitelist: only public repos have a link and a badge; private ones show nothing
    await page.goto(base + "/projects/", { waitUntil: "networkidle" });
    for (const name of ["docker-swarm-mcp", "personal-hub"]) {
      if ((await page.locator(`a[href*="${name}"]`).count()) !== 0) fail(`link to private repo ${name} is active`);
    }
    const badges = await page.locator("main li.panel .tag", { hasText: "Open source" }).count();
    if (badges !== 4) fail(`expected 4 Open source badges, found ${badges}`);
    if ((await page.locator("main li.panel[id]").count()) !== 11) fail("project cards must be one panel with an id each");

    // Product buttons: SIAP, Wavy and Wabi, Psikotes on projects; only SIAP on home (disfo and pos have none). New tab, safe rel
    const wantProd: Record<string, string[]> = {
      "/projects/": ["siap", "wavy-wabi", "psikotes"],
      "/": ["siap"],
    };
    for (const path of ["/projects/", "/"]) {
      await page.goto(base + path, { waitUntil: "networkidle" });
      const prod = await page.locator("main a[data-product-link]").evaluateAll((els) =>
        els.map((e) => [e.closest("li.panel")?.id, e.getAttribute("target"), e.getAttribute("rel")].join(" ")),
      );
      const want = wantProd[path].map((id) => `${id} _blank noopener noreferrer`);
      if (prod.join("|") !== want.join("|")) fail(`product buttons on ${path}: ${prod.join("|")}`);
    }

    // "View product" accessible names are unique on /projects
    await page.goto(base + "/projects/", { waitUntil: "networkidle" });
    const prodNames = await page.locator("main a[data-product-link]").evaluateAll((els) => els.map((e) => (e.textContent ?? "").replace(/\s+/g, " ").trim()));
    if (new Set(prodNames).size !== prodNames.length || prodNames.length === 0) fail(`product button names not unique: ${prodNames.join(" | ")}`);

    // Home: exactly three compact project cards, no tech tags; closing contact section with a mailto link
    for (const hp of ["/", "/id/"]) {
      await page.goto(base + hp, { waitUntil: "networkidle" });
      const ids = await page.locator("section[aria-labelledby=home-projects] li.panel").evaluateAll((els) => els.map((e) => e.id));
      if (ids.join() !== "siap,disfo,pos") fail(`home project cards on ${hp} @${viewport.width}: ${ids.join()}`);
      if ((await page.locator("section[aria-labelledby=home-projects] .tag").count()) !== 0) fail(`home shows tech tags on ${hp} @${viewport.width}`);
      const last = page.locator("main section").last();
      if ((await last.locator("h2").count()) !== 1 || (await last.getAttribute("aria-labelledby")) !== "home-contact") fail(`home closing section missing on ${hp} @${viewport.width}`);
      if ((await last.locator('a[href^="mailto:"]').count()) !== 1) fail(`home closing section has no email link on ${hp} @${viewport.width}`);
    }
    await page.goto(base + "/projects/", { waitUntil: "networkidle" });

    // Skills link to project cards by anchor, and every anchor exists
    await page.goto(base + "/skills/", { waitUntil: "networkidle" });
    const anchors = await page.locator('main a[href*="/projects/#"]').evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).hash.slice(1)));
    await page.goto(base + "/projects/", { waitUntil: "networkidle" });
    for (const a of new Set(anchors)) if ((await page.locator(`#${a}`).count()) !== 1) fail(`skills link to missing project anchor #${a}`);

    // Case study order on the projects page: cmcentre first
    const order = await page.locator("main h3").allTextContents();
    if (order.slice(0, 5).join("|") !== "SIAP ecosystem|Disfo|Wavy and Wabi|POS|Psikotes") fail(`cmcentre order wrong: ${order.slice(0, 5).join("|")}`);

    // Keyboard focus is visible on first tab stop
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
    if (outline === "none") fail("focused element has no outline");

    // Browser language suggests, never redirects
    const idCtx = await browser.newContext({ viewport, locale: "id-ID" });
    const idPage = await idCtx.newPage();
    await idPage.goto(base + "/projects/", { waitUntil: "networkidle" });
    if (new URL(idPage.url()).pathname !== "/projects/") fail("browser language forced a redirect");
    if ((await idPage.locator('a[hreflang="id"]').count()) < 2) fail("no language suggestion shown for id browser");
    await idCtx.close();

    if (consoleErrors.length) fail(`console errors @${viewport.width}: ${[...new Set(consoleErrors)].join(" | ")}`);
    await ctx.close();
  }
  await browser.close();
} finally {
  server.kill();
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
if (expectPending && process.env.PENDING_OUT) await Bun.write(process.env.PENDING_OUT, pending.join("\n"));
console.log(`a11y: ${routes.length} routes x 2 viewports ok`);
