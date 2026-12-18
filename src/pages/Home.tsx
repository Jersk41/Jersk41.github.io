import { Link } from "react-router";
import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";
import { CaseStudyList } from "../components/CaseStudyList";
import { ProjectList } from "../components/ProjectList";
import { ContactLinks } from "../components/ContactLinks";

export function Home() {
  const lang = useLang();
  const t = useT();
  usePageHead(t("site.name"));

  return (
    <div className="stack-section">
      <section aria-labelledby="home-title">
        <h1 id="home-title" className="text-h1">
          {t("site.name")}
        </h1>
        <p className="mt-3 flex flex-wrap gap-x-4 text-muted">
          <span>{t("home.role")}</span>
          <span>{t("home.location")}</span>
        </p>
        <p className="mt-4 prose-cs">{t("home.summary")}</p>
        <div className="mt-4">
          <ContactLinks />
        </div>
      </section>

      <section aria-labelledby="home-cases">
        <h2 id="home-cases" className="text-h3">
          {t("home.cases")}
        </h2>
        <div className="mt-6">
          <CaseStudyList />
        </div>
        <p className="mt-4">
          <Link to={pagePath(lang, "caseStudies")} className="touch">
            {t("home.allCases")}
          </Link>
        </p>
      </section>

      <section aria-labelledby="home-projects">
        <h2 id="home-projects" className="text-h3">
          {t("home.projects")}
        </h2>
        <div className="mt-6">
          <ProjectList group="cmcentre" />
        </div>
        <p className="mt-4">
          <Link to={pagePath(lang, "projects")} className="touch">
            {t("home.allProjects")}
          </Link>
        </p>
      </section>
    </div>
  );
}
