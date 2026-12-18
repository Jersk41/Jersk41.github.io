import { Link, NavLink, useLocation } from "react-router";
import { useLang, useT } from "../i18n";
import { LANGS, pagePath, switchLangPath, type PageKey } from "../lib/routes";

const ITEMS: PageKey[] = ["caseStudies", "projects", "skills", "about", "contact"];
const linkCls = "touch px-2 text-caption text-muted hover:text-fg aria-[current=page]:text-fg";

export function Header() {
  const lang = useLang();
  const t = useT();
  const { pathname } = useLocation();

  return (
    <header className="border-b border-line">
      <div className="page grid grid-cols-[1fr_auto] items-center gap-x-6 py-2 md:flex md:flex-wrap md:justify-between">
        <Link to={pagePath(lang, "home")} className="touch col-start-1 row-start-1 justify-self-start font-semibold text-fg hover:no-underline" aria-label={`${t("site.name")}, ${t("nav.home")}`}>
          {t("site.name")}
        </Link>
        <nav aria-label={t("a11y.mainNav")} className="col-span-2 row-start-2 -mx-2 flex flex-wrap items-center">
          {ITEMS.map((page) => (
            <NavLink key={page} to={pagePath(lang, page)} end={false} className={linkCls}>
              {t(`nav.${page}`)}
            </NavLink>
          ))}
        </nav>
        <ul aria-label={t("a11y.language")} className="col-start-2 row-start-1 flex items-center font-mono text-label">
          {LANGS.map((l) => (
            <li key={l}>
              <Link
                to={switchLangPath(pathname, l)}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
                className="touch min-w-11 justify-center text-muted hover:text-fg aria-[current=true]:text-fg aria-[current=true]:underline aria-[current=true]:underline-offset-4"
              >
                <span aria-hidden="true">{l.toUpperCase()}</span>
                <span className="sr-only">{l.toUpperCase()} ({t(`lang.${l}`)})</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
