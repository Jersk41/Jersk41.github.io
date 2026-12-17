// Pure module: shared by the app and by scripts/prerender.ts (run with bun).
export type Lang = "en" | "id";
export const LANGS: Lang[] = ["en", "id"];
export const DEFAULT_LANG: Lang = "en";
export const SITE_URL = "https://japarsidik.my.id";

export type PageKey = "home" | "caseStudies" | "caseStudy" | "projects" | "skills" | "about" | "contact";

const SEGMENT: Record<PageKey, string> = {
  home: "",
  caseStudies: "case-studies",
  caseStudy: "case-studies",
  projects: "projects",
  skills: "skills",
  about: "about",
  contact: "contact",
};

export function langPrefix(lang: Lang): string {
  return lang === DEFAULT_LANG ? "" : `/${lang}`;
}

export function pagePath(lang: Lang, page: PageKey, slug?: string): string {
  const segs = [lang === DEFAULT_LANG ? "" : lang, SEGMENT[page]];
  if (page === "caseStudy" && slug) segs.push(slug);
  return "/" + segs.filter(Boolean).join("/");
}

export function langFromPath(pathname: string): Lang {
  return pathname === "/id" || pathname.startsWith("/id/") ? "id" : "en";
}

/** Path of the same page in another language (structure is identical). */
export function switchLangPath(pathname: string, to: Lang): string {
  const from = langFromPath(pathname);
  const rest = from === "id" ? pathname.slice(3) || "/" : pathname;
  return to === "id" ? (rest === "/" ? "/id" : `/id${rest}`) : rest;
}

/** URL as GitHub Pages serves it: directories end with a slash. */
export function canonicalUrl(path: string): string {
  const p = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  return `${SITE_URL}${p}`;
}

export interface RouteEntry {
  lang: Lang;
  page: PageKey;
  slug?: string;
  path: string;
}

/** Every static route, both languages, same structure. */
export function allRoutes(slugs: string[]): RouteEntry[] {
  const out: RouteEntry[] = [];
  for (const lang of LANGS) {
    for (const page of ["home", "caseStudies", "projects", "skills", "about", "contact"] as PageKey[]) {
      out.push({ lang, page, path: pagePath(lang, page) });
    }
    for (const slug of slugs) {
      out.push({ lang, page: "caseStudy", slug, path: pagePath(lang, "caseStudy", slug) });
    }
  }
  return out;
}
