import { Link } from "react-router";
import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";
import { caseStudies, pickDoc } from "../content/caseStudies";
import { Pending } from "../components/Pending";
import { Panel } from "../components/Panel";

export function CaseStudies() {
  const lang = useLang();
  const t = useT();
  usePageHead(`${t("cases.title")} - ${t("site.name")}`);

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("cases.title")}
        </h1>
        <p className="mt-3 prose-cs">
          <Pending hint={t("cases.hint.intro")} />
        </p>
      </section>
      <Panel title={t("cases.title")}>
        <ul>
          {caseStudies.map((cs) => {
            const { doc, docLang } = pickDoc(cs, lang);
            return (
              <li key={cs.slug} className="border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0">
                <h3 className="text-h3">
                  <Link to={pagePath(lang, "caseStudy", cs.slug)} lang={docLang}>
                    {doc.title || <Pending hint={t("cases.hint.title")} />}
                  </Link>
                </h3>
                <p className="mt-1 text-caption text-muted" lang={docLang}>
                  {doc.summary || <Pending hint={t("cases.hint.summary")} />}
                </p>
                <p className="mt-2 font-mono text-label text-muted">
                  {t("cases.slug")}: {cs.slug}
                </p>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
