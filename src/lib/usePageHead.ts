import { useEffect } from "react";
import { useLocation } from "react-router";
import { buildHead, notFoundHead, headToHtml } from "../seo";
import { useLang } from "../i18n";

/** Sets <title>, <html lang>, canonical and hreflang links. Replaces the prerendered [data-seo] tags. */
export function usePageHead(title: string, notFound = false, description?: string) {
  const lang = useLang();
  const { pathname } = useLocation();
  useEffect(() => {
    const spec = notFound ? notFoundHead(lang, title) : buildHead(lang, pathname, title, description);
    document.documentElement.lang = lang;
    document.title = title;
    document.head.querySelectorAll("[data-seo]").forEach((n) => n.remove());
    document.head.insertAdjacentHTML("beforeend", headToHtml(spec));
  }, [lang, pathname, title, notFound, description]);
}
