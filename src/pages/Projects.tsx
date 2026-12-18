import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { ProjectList } from "../components/ProjectList";

export function Projects() {
  const t = useT();
  usePageHead(`${t("projects.title")} - ${t("site.name")}`);

  return (
    <div className="page-stack">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("projects.title")}
        </h1>
        <p className="mt-3 prose-cs">{t("projects.intro")}</p>
      </section>

      <section aria-labelledby="cmcentre-title">
        <h2 id="cmcentre-title" className="text-h3">
          {t("projects.cmcentre")}
        </h2>
        <div className="mt-4">
          <ProjectList group="cmcentre" />
        </div>
      </section>

      <section aria-labelledby="other-title">
        <h2 id="other-title" className="text-h3">
          {t("projects.other")}
        </h2>
        <div className="mt-4">
          <ProjectList group="other" />
        </div>
      </section>
    </div>
  );
}
