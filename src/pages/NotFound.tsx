import { Link } from "react-router";
import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";

export function NotFound() {
  const lang = useLang();
  const t = useT();
  usePageHead(`${t("notFound.title")} - ${t("site.name")}`, true);
  return (
    <section aria-labelledby="page-title">
      <h1 id="page-title" className="text-h2">
        {t("notFound.title")}
      </h1>
      <p className="mt-3 text-muted">{t("notFound.text")}</p>
      <p className="mt-4">
        <Link to={pagePath(lang, "home")} className="touch">
          {t("notFound.home")}
        </Link>
      </p>
    </section>
  );
}
