import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";
import { CaseStudyList } from "../components/CaseStudyList";
import { ProjectList } from "../components/ProjectList";
import { AllLink } from "../components/AllLink";
import { ContactLinks } from "../components/ContactLinks";

export function Home() {
  const lang = useLang();
  const t = useT();
  usePageHead(t("site.name"), false, t("home.description"));

  return (
    <div className="stack-section">
      <section aria-labelledby="home-title">
        <h1 id="home-title" className="text-h1">
          {t("site.name")}
        </h1>
        <p className="panel-label mt-3 flex flex-col sm:flex-row">
          <span className="sm:pr-3">{t("home.role")}</span>
          <span className="sm:border-l sm:border-muted sm:pl-3">{t("home.location")}</span>
        </p>
        <p className="measure mt-4">{t("home.summary")}</p>
        <ul className="panel-label mt-4 flex flex-col sm:flex-row" aria-label={t("home.proofLabel")}>
          {["1", "2", "3"].map((n, i) => (
            <li key={n} className={i > 0 ? "sm:border-l sm:border-muted sm:px-3" : "sm:pr-3"}>
              {t(`home.proof.${n}`)}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <ContactLinks only={["email", "cv"]} primary="email" />
        </div>
      </section>

      <section aria-labelledby="home-cases">
        <h2 id="home-cases" className="text-h2">
          {t("home.cases")}
        </h2>
        <div className="mt-6">
          <CaseStudyList />
        </div>
        <p className="mt-4">
          <AllLink to={pagePath(lang, "caseStudies")}>{t("home.allCases")}</AllLink>
        </p>
      </section>

      <section aria-labelledby="home-projects">
        <h2 id="home-projects" className="text-h2">
          {t("home.projects")}
        </h2>
        <div className="mt-6">
          <ProjectList featured compact />
        </div>
        <p className="mt-4">
          <AllLink to={pagePath(lang, "projects")}>{t("home.allProjects")}</AllLink>
        </p>
      </section>

      <section aria-labelledby="home-contact">
        <h2 id="home-contact" className="text-h2">
          {t("home.contact")}
        </h2>
        <p className="measure mt-3">{t("contact.intro")}</p>
        <div className="mt-4">
          <ContactLinks only={["email", "cv"]} primary="email" />
        </div>
      </section>
    </div>
  );
}
