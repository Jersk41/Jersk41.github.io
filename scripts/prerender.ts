// Runs after `vite build` (with bun). GitHub Pages serves static files only, so every route
// gets its own index.html with the right <html lang>, <title>, canonical and hreflang links.
// Unknown paths get 404.html, which boots the same app and renders the not-found page.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { allRoutes, canonicalUrl, switchLangPath, SITE_URL, LANGS } from "../src/lib/routes";
import { parseFrontmatter } from "../src/lib/frontmatter";
import { buildHead, headToHtml, notFoundHead } from "../src/seo";
import en from "../src/i18n/en.json";
import id from "../src/i18n/id.json";

const dict = { en, id };
const dist = join(import.meta.dir, "..", "dist");
const csDir = join(import.meta.dir, "..", "src", "content", "case-studies");
const template = readFileSync(join(dist, "index.html"), "utf8");

const slugs = new Set<string>();
const titles: Record<string, Record<string, string>> = { en: {}, id: {} };
for (const lang of ["en", "id"] as const) {
  const dir = join(csDir, lang);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".md"))) {
    const slug = f.replace(/\.md$/, "");
    slugs.add(slug);
    titles[lang][slug] = parseFrontmatter(readFileSync(join(dir, f), "utf8")).data.title ?? "";
  }
}

function render(lang: "en" | "id", title: string, headHtml: string): string {
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</title>`)
    .replace("</head>", `    ${headHtml}\n  </head>`);
}

function pageTitle(lang: "en" | "id", page: string, slug?: string): string {
  const d = dict[lang];
  const site = d.site.name;
  if (page === "home") return site;
  if (page === "caseStudy") {
    const own = titles[lang][slug!] || titles[lang === "en" ? "id" : "en"][slug!];
    return `${own || d.cases.untitled} - ${site}`;
  }
  const label = { caseStudies: d.cases.title, projects: d.projects.title, skills: d.skills.title, about: d.about.title, contact: d.contact.title }[page]!;
  return `${label} - ${site}`;
}

const routes = allRoutes([...slugs].sort());
for (const r of routes) {
  const html = render(r.lang, pageTitle(r.lang, r.page, r.slug), headToHtml(buildHead(r.lang, r.path, pageTitle(r.lang, r.page, r.slug), r.page === "home" ? dict[r.lang].home.description : undefined)));
  const out = r.path === "/" ? join(dist, "index.html") : join(dist, r.path, "index.html");
  mkdirSync(join(out, ".."), { recursive: true });
  writeFileSync(out, html);
}
writeFileSync(join(dist, "404.html"), render("en", `${en.notFound.title} - ${en.site.name}`, headToHtml(notFoundHead("en", ""))));
// Sitemap with hreflang alternates, and robots.txt pointing at it. Both use SITE_URL.
const urlset = routes
  .map((r) => {
    const alts = [...LANGS.map((l) => [l, switchLangPath(r.path, l)] as const), ["x-default", switchLangPath(r.path, "en")] as const]
      .map(([hl, p]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${canonicalUrl(p)}" />`)
      .join("\n");
    return `  <url>\n    <loc>${canonicalUrl(r.path)}</loc>\n${alts}\n  </url>`;
  })
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlset}\n</urlset>\n`,
);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`prerender: ${routes.length} routes + 404.html`);
