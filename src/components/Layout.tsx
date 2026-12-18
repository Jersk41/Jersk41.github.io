import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { useT } from "../i18n";
import { LangProvider } from "../i18n/LangProvider";
import type { Lang } from "../lib/routes";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { LangSuggestion } from "./LangSuggestion";

function Shell() {
  const t = useT();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-10 focus:bg-surface focus:px-3 focus:py-2"
      >
        {t("a11y.skip")}
      </a>
      <LangSuggestion />
      <Header />
      <main id="main" tabIndex={-1} className="page pt-12 md:pt-16">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function Layout({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <Shell />
    </LangProvider>
  );
}
