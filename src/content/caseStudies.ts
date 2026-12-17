import { parseFrontmatter } from "../lib/frontmatter";
import type { Lang } from "../lib/routes";

export interface CaseStudyDoc {
  title: string;
  summary: string;
  order: number;
  body: string;
}
export interface CaseStudy {
  slug: string;
  docs: Partial<Record<Lang, CaseStudyDoc>>;
}

const files = import.meta.glob("./case-studies/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const map = new Map<string, CaseStudy>();
for (const [file, raw] of Object.entries(files)) {
  const m = /case-studies\/(en|id)\/([^/]+)\.md$/.exec(file);
  if (!m) continue;
  const lang = m[1] as Lang;
  const slug = m[2];
  const { data, body } = parseFrontmatter(raw);
  const entry = map.get(slug) ?? { slug, docs: {} };
  entry.docs[lang] = {
    title: data.title ?? "",
    summary: data.summary ?? "",
    order: Number(data.order ?? 999),
    body,
  };
  map.set(slug, entry);
}

export const caseStudies: CaseStudy[] = [...map.values()].sort((a, b) => {
  const oa = (a.docs.en ?? a.docs.id)?.order ?? 999;
  const ob = (b.docs.en ?? b.docs.id)?.order ?? 999;
  return oa - ob || a.slug.localeCompare(b.slug);
});

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return map.get(slug);
}

/** Preferred language version, else the other one (with `fallback: true`). */
export function pickDoc(cs: CaseStudy, lang: Lang): { doc: CaseStudyDoc; docLang: Lang; fallback: boolean } {
  const own = cs.docs[lang];
  if (own) return { doc: own, docLang: lang, fallback: false };
  const other: Lang = lang === "en" ? "id" : "en";
  return { doc: cs.docs[other]!, docLang: other, fallback: true };
}
