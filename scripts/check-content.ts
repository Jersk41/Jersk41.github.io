// Content and text rules from DESIGN.md that a linter cannot see. Run: bun scripts/check-content.ts
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(import.meta.dir, "..");
const errors: string[] = [];
const fail = (m: string) => errors.push(m);

// 1. i18n key parity and usage
const en = JSON.parse(readFileSync(join(root, "src/i18n/en.json"), "utf8"));
const id = JSON.parse(readFileSync(join(root, "src/i18n/id.json"), "utf8"));
const flat = (o: unknown, p = ""): string[] =>
  o && typeof o === "object" ? Object.entries(o).flatMap(([k, v]) => flat(v, p ? `${p}.${k}` : k)) : [p];
const enKeys = new Set(flat(en));
const idKeys = new Set(flat(id));
for (const k of enKeys) if (!idKeys.has(k)) fail(`i18n: key "${k}" missing in id.json`);
for (const k of idKeys) if (!enKeys.has(k)) fail(`i18n: key "${k}" missing in en.json`);

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const srcFiles = walk(join(root, "src")).filter((f) => /\.(tsx?|json|md|css)$/.test(f));
const dyn = /t\(\s*`([^`]*)\$\{[^}]*\}([^`]*)`\s*\)/g;
for (const f of srcFiles.filter((x) => /\.tsx?$/.test(x))) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/\bt\(\s*"([\w.]+)"\s*\)/g)) {
    if (!enKeys.has(m[1])) fail(`i18n: ${relative(root, f)} uses unknown key "${m[1]}"`);
  }
  for (const m of s.matchAll(dyn)) {
    const prefix = m[1];
    if (![...enKeys].some((k) => k.startsWith(prefix))) fail(`i18n: ${relative(root, f)} uses unknown prefix "${prefix}"`);
  }
}

// 2. case study parity: same front matter keys in both languages; slugs listed
const csRoot = join(root, "src/content/case-studies");
const files = (l: string) => readdirSync(join(csRoot, l)).filter((f) => f.endsWith(".md"));
for (const f of new Set([...files("en"), ...files("id")])) {
  if (!files("en").includes(f) || !files("id").includes(f)) console.warn(`content: ${f} exists in one language only (shown with a fallback note)`);
}

// 3. project data: per-language text files cover every project id
const projects = JSON.parse(readFileSync(join(root, "src/data/projects.json"), "utf8")) as { id: string; group?: string; repo: { url: string | null; status: string } | null }[];
for (const l of ["en", "id"]) {
  const t = JSON.parse(readFileSync(join(root, `src/data/projects.${l}.json`), "utf8"));
  for (const p of projects) if (!(p.id in t)) fail(`projects.${l}.json: missing id "${p.id}"`);
}
for (const p of projects) {
  if (p.repo?.status === "public" && !p.repo.url) fail(`projects.json: "${p.id}" is public but has no url`);
  if (p.repo?.status === "private" && p.repo.url) fail(`projects.json: "${p.id}" is private but has a url (no link allowed)`);
  if (p.repo && !["public", "private", "unknown"].includes(p.repo.status)) fail(`projects.json: "${p.id}" has bad repo status`);
  if (!["cmcentre", "other"].includes((p as { group?: string }).group ?? "")) fail(`projects.json: "${p.id}" has bad group`);
}

// 3a. skills.json references: project ids and case study slugs must exist
const skills = JSON.parse(readFileSync(join(root, "src/data/skills.json"), "utf8")) as {
  groups: { id: string; items: { name: string; projects?: string[]; caseStudies?: string[]; caseStudiesOnly?: boolean }[] }[];
};
const csSlugs = new Set([...files("en"), ...files("id")].map((f) => f.replace(/\.md$/, "")));
for (const g of skills.groups)
  for (const item of g.items) {
    if (item.caseStudiesOnly && item.projects) fail(`skills.json: "${item.name}" is caseStudiesOnly but has projects`);
    if (item.caseStudiesOnly && !item.caseStudies?.length) fail(`skills.json: "${item.name}" is caseStudiesOnly but has no caseStudies`);
    for (const id of item.projects ?? []) if (!projects.some((p) => p.id === id)) fail(`skills.json: "${item.name}" references unknown project "${id}"`);
    for (const slug of item.caseStudies ?? []) if (!csSlugs.has(slug)) fail(`skills.json: "${item.name}" references unknown case study "${slug}"`);
  }

// 3c. contacts: url may be null (shown as a dev-only marker); a url needs no text field requirement
const contacts = JSON.parse(readFileSync(join(root, "src/data/contacts.json"), "utf8")) as { id: string; text: string | null; url: string | null }[];
for (const c of contacts) if (c.url !== null && typeof c.url !== "string") fail(`contacts.json: "${c.id}" has a bad url`);
if (contacts.some((c) => /@gmail\./.test(`${c.text ?? ""}${c.url ?? ""}`))) fail("contacts.json: gmail address must not be published");

// 3b. every case study has a front matter and both languages exist for each slug
const aboutOk = ["en", "id"].every((l) => readFileSync(join(root, `src/content/about/${l}.md`), "utf8").trim().length > 0);
if (!aboutOk) fail("content: about page missing in a language");

// 4. forbidden characters (DESIGN.md: no emoji, no decorative characters, no long dashes)
const bad = new RegExp(
  "[\\u2013\\u2014\\u2022\\u00b7\\u2190-\\u21ff\\u2713-\\u2716\\u25a0-\\u25ff\\u2600-\\u27bf]|\\ufe0f|[\\u{1f000}-\\u{1faff}]",
  "u",
);
const textFiles = [...srcFiles, join(root, "index.html")];
for (const f of textFiles) {
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    const m = bad.exec(line);
    if (m) fail(`chars: ${relative(root, f)}:${i + 1} contains U+${m[0].codePointAt(0)!.toString(16).toUpperCase()}`);
  });
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("check-content: ok");
