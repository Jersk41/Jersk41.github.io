import { Link } from "react-router";
import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";
import { caseStudies, pickDoc } from "../content/caseStudies";
import { byGroup } from "../data/projects";
import { Panel } from "../components/Panel";
import { Pending } from "../components/Pending";
import { ProjectRow } from "../components/ProjectRow";

export function Home() {
  const lang = useLang();
  const t = useT();
  usePageHead(t("site.name"));
  const featured = byGroup("cmcentre");

  return (
    <div className="stack-section">
      <section aria-labelledby="home-title">
        <h1 id="home-title" className="text-h1">
          {t("site.name")}
        </h1>
        <p className="mt-3 text-muted">
          <Pending hint={t("home.hint.role")} />
        </p>
        <p className="mt-4 prose-cs">
          <Pending hint={t("home.hint.summary")} />
        </p>
      </section>

      <Panel title={t("home.cases")}>
        <ul>
          {caseStudies.map((cs) => {
            const { doc, docLang } = pickDoc(cs, lang);
            return (
              <li key={cs.slug} className="border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
                <h3 className="text-h3">
                  <Link to={pagePath(lang, "caseStudy", cs.slug)} lang={docLang}>
                    {doc.title || <Pending hint={t("cases.hint.title")} />}
                  </Link>
                </h3>
                <p className="mt-1 font-mono text-label text-muted">{cs.slug}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-4">
          <Link to={pagePath(lang, "caseStudies")} className="touch">
            {t("home.allCases")}
          </Link>
        </p>
      </Panel>

      <Panel title={t("home.projects")}>
        <ul>
          {featured.map((p) => (
            <ProjectRow key={p.id} project={p} />
          ))}
        </ul>
        <p className="mt-4">
          <Link to={pagePath(lang, "projects")} className="touch">
            {t("home.allProjects")}
          </Link>
        </p>
      </Panel>
    </div>
  );
}
