import { Link } from "react-router";
import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";
import skills from "../data/skills.json";
import { projects, projectText } from "../data/projects";
import { caseStudies, getCaseStudy, pickDoc } from "../content/caseStudies";
import { Panel } from "../components/Panel";
import { Pending } from "../components/Pending";
import { SHOW_PENDING } from "../lib/pending";

interface SkillItem {
  name: string;
  projects?: string[];
  caseStudies?: string[];
  /** Link to case studies only; never derive project links from technology tags. */
  caseStudiesOnly?: boolean;
}

export function Skills() {
  const lang = useLang();
  const t = useT();
  usePageHead(`${t("skills.title")} - ${t("site.name")}`);

  /** Projects from technology tags plus explicit ids, deduplicated, in projects.json order. */
  const usedIn = (skill: SkillItem) =>
    skill.caseStudiesOnly
      ? []
      : projects.filter(
          (p) =>
            p.technologies.some((x) => x.toLowerCase() === skill.name.toLowerCase()) || skill.projects?.includes(p.id),
        );
  const casesFor = (skill: SkillItem) =>
    caseStudies.filter((cs) => skill.caseStudies?.includes(cs.slug) && getCaseStudy(cs.slug));

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("skills.title")}
        </h1>
        {SHOW_PENDING && (
          <p className="mt-3 prose-cs">
            <Pending hint={t("skills.hint.intro")} />
          </p>
        )}
      </section>

      <div className="space-y-6">
        {skills.groups.map((g) => (
          <Panel key={g.id} title={t(`skills.group.${g.id}`)}>
            <ul>
              {(g.items as SkillItem[]).map((item) => {
                const related = usedIn(item);
                const cases = casesFor(item);
                const evidence = [
                  ...cases.map((cs) => {
                    const { doc, docLang } = pickDoc(cs, lang);
                    return (
                      <Link key={cs.slug} className="underline underline-offset-4" lang={docLang} to={pagePath(lang, "caseStudy", cs.slug)}>
                        {doc.title}
                      </Link>
                    );
                  }),
                  ...related.map((p) => (
                    <Link key={p.id} className="underline underline-offset-4" to={`${pagePath(lang, "projects")}#${p.id}`}>
                      {projectText(lang, p.id).name ?? p.name}
                    </Link>
                  )),
                ];
                if (evidence.length === 0 && !SHOW_PENDING) {
                  return (
                    <li key={item.name} className="border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0">
                      <h3 className="font-mono text-body">{item.name}</h3>
                    </li>
                  );
                }
                return (
                  <li key={item.name} className="border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0">
                    <h3 className="font-mono text-body">{item.name}</h3>
                    <p className="mt-1 text-caption text-muted">
                      {evidence.length > 0 ? (
                        <>
                          {t("skills.usedIn")}:{" "}
                          {evidence.map((e, i) => (
                            <span key={i}>
                              {i > 0 && ", "}
                              {e}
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
