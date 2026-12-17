import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { byGroup } from "../data/projects";
import { Panel } from "../components/Panel";
import { Pending } from "../components/Pending";
import { ProjectRow } from "../components/ProjectRow";

export function Projects() {
  const t = useT();
  usePageHead(`${t("projects.title")} - ${t("site.name")}`);

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("projects.title")}
        </h1>
        <p className="mt-3 prose-cs">
          <Pending hint={t("projects.hint.intro")} />
        </p>
      </section>

      <Panel title={t("projects.cmcentre")}>
        <ul>
          {byGroup("cmcentre").map((p) => (
            <ProjectRow key={p.id} project={p} />
          ))}
        </ul>
      </Panel>

      <Panel title={t("projects.own")}>
        <ul>
          {byGroup("own").map((p) => (
            <ProjectRow key={p.id} project={p} />
          ))}
        </ul>
      </Panel>

      <section id="other" aria-labelledby="other-title" className="scroll-mt-8">
        <h2 id="other-title" className="text-h3">
          {t("projects.other")}
        </h2>
        <div className="mt-6 space-y-6">
          <Panel title={t("projects.other")} level={3}>
            <ul>
              {byGroup("other").map((p) => (
                <ProjectRow key={p.id} project={p} />
              ))}
            </ul>
          </Panel>
          <Panel title={t("projects.oss")} level={3}>
            <ul>
              {byGroup("oss").map((p) => (
                <ProjectRow key={p.id} project={p} />
              ))}
            </ul>
          </Panel>
        </div>
      </section>
    </div>
  );
}
