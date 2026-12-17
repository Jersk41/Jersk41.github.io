import { Link } from "react-router";
import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";
import skills from "../data/skills.json";
import { projects, projectText } from "../data/projects";
import { Panel } from "../components/Panel";
import { Pending } from "../components/Pending";

export function Skills() {
  const lang = useLang();
  const t = useT();
  usePageHead(`${t("skills.title")} - ${t("site.name")}`);
  const usedIn = (skill: string) =>
    projects.filter((p) => p.technologies.some((x) => x.toLowerCase() === skill.toLowerCase()));

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("skills.title")}
        </h1>
        <p className="mt-3 prose-cs">
          <Pending hint={t("skills.hint.intro")} />
        </p>
      </section>

      <div className="space-y-6">
        {skills.groups.map((g) => (
          <Panel key={g.id} title={t(`skills.group.${g.id}`)}>
            <ul>
              {g.items.map(({ name, caseStudy }: { name: string; caseStudy?: string }) => {
                const related = usedIn(name);
                return (
                  <li key={name} className="border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0">
                    <h3 className="font-mono text-body">{name}</h3>
                    <p className="mt-1 text-caption text-muted">
                      {related.length > 0 || caseStudy ? (
                        <>
                          {t("skills.usedIn")}:{" "}
                          {caseStudy && (
                            <span>
                              <Link className="underline underline-offset-4" to={pagePath(lang, "caseStudy", caseStudy)}>
                                {t("skills.seeCase")}
                              </Link>
                              {related.length > 0 && ", "}
                            </span>
                          )}
                          {related.map((p, i) => (
                            <span key={p.id}>
                              {i > 0 && ", "}
                              <Link className="underline underline-offset-4" to={`${pagePath(lang, "projects")}${p.group === "other" || p.group === "oss" ? "#other" : ""}`}>{projectText(lang, p.id).name ?? p.name}</Link>
                            </span>
                          ))}
                        </>
                      ) : (
                        <Pending hint={t("skills.hint.evidence")} />
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Panel>
        ))}
      </div>
    </div>
  );
}
