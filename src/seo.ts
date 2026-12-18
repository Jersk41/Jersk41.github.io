import { LANGS, SITE_URL, canonicalUrl, switchLangPath, type Lang } from "./lib/routes";

export interface HeadLink {
  rel: "canonical" | "alternate";
  href: string;
  hreflang?: string;
}

export interface HeadSpec {
  lang: Lang;
  title: string;
  links: HeadLink[];
  noindex?: boolean;
  description?: string;
}

/** Canonical + hreflang alternates for a page, from its path in any language. */
export function buildHead(lang: Lang, path: string, title: string, description?: string): HeadSpec {
  const links: HeadLink[] = [{ rel: "canonical", href: canonicalUrl(path) }];
  for (const l of LANGS) {
    links.push({ rel: "alternate", hreflang: l, href: canonicalUrl(switchLangPath(path, l)) });
  }
  links.push({
    rel: "alternate",
    hreflang: "x-default",
    href: canonicalUrl(switchLangPath(path, "en")),
  });
  return { lang, title, links, ...(description ? { description } : {}) };
}

export const notFoundHead = (lang: Lang, title: string): HeadSpec => ({
  lang,
  title,
  links: [],
  noindex: true,
});

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Serialized for the static (prerendered) HTML. Marked data-seo so the app can replace it. */
export function headToHtml(h: HeadSpec): string {
  const tags = h.links.map(
    (l) =>
      `<link data-seo rel="${l.rel}"${l.hreflang ? ` hreflang="${l.hreflang}"` : ""} href="${esc(l.href)}" />`,
  );
  if (h.description) tags.push(`<meta data-seo name="description" content="${esc(h.description)}" />`);
  if (h.noindex) tags.push(`<meta data-seo name="robots" content="noindex" />`);
  // Social preview: same canonical address as the page, on SITE_URL.
  const canonical = h.links.find((l) => l.rel === "canonical")?.href;
  if (canonical) {
    const og: [string, string][] = [
      ["og:type", "website"],
      ["og:url", canonical],
      ["og:title", h.title],
      ...(h.description ? [["og:description", h.description] as [string, string]] : []),
      ["og:locale", h.lang === "id" ? "id_ID" : "en_US"],
      ["og:image", `${SITE_URL}/me.jpg`],
    ];
    for (const [p, c] of og) tags.push(`<meta data-seo property="${p}" content="${esc(c)}" />`);
    tags.push(`<meta data-seo name="twitter:card" content="summary" />`);
  }
  return tags.join("\n    ");
}

export { SITE_URL };
