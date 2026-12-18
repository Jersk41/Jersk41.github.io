import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { Pending } from "../components/Pending";
import { ProjectList } from "../components/ProjectList";
import { SHOW_PENDING } from "../lib/pending";

export function Projects() {
  const t = useT();
  usePageHead(`${t("projects.title")} - ${t("site.name")}`);

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("projects.title")}
        </h1>
        {SHOW_PENDING && (
          <p className="mt-3 prose-cs">
            <Pending hint={t("projects.hint.intro")} />
          </p>
        )}
      </section>

      <section aria-labelledby="cmcentre-title">
        <h2 id="cmcentre-title" className="text-h3">
          {t("projects.cmcentre")}
        </h2>
        <div className="mt-6">
          <ProjectList group="cmcentre" />
        </div>
      </section>

      <section aria-labelledby="other-title">
        <h2 id="other-title" className="text-h3">
          {t("projects.other")}
        </h2>
        <div className="mt-6">
          <ProjectList group="other" />
        </div>
      </section>
    </div>
  );
}
