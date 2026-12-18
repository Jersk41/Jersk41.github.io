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

/** Links in the muted "used in" line: neutral by default so they stay distinguishable from the label, accent on hover and focus. */
const evidenceLink = "text-fg hover:text-accent focus-visible:text-accent";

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
    <div className="page-stack">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("skills.title")}
        </h1>
      </section>

      {skills.groups.map((g) => (
          <Panel key={g.id} title={t(`skills.group.${g.id}`)}>
            <dl>
              {(g.items as SkillItem[]).map((item) => {
                const related = usedIn(item);
                const cases = casesFor(item);
                const evidence = [
                  ...cases.map((cs) => {
                    const { doc, docLang } = pickDoc(cs, lang);
                    return (
                      <Link key={cs.slug} className={evidenceLink} lang={docLang} to={pagePath(lang, "caseStudy", cs.slug)}>
                        {doc.title}
                      </Link>
                    );
                  }),
                  ...related.map((p) => (
                    <Link key={p.id} className={evidenceLink} to={`${pagePath(lang, "projects")}#${p.id}`}>
                      {projectText(lang, p.id).name ?? p.name}
                    </Link>
                  )),
                ];
                const showUsedIn = evidence.length > 0 || SHOW_PENDING;
                return (
                  <div key={item.name} className="border-t border-line py-2 first:border-t-0 first:pt-0 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-x-6">
                    <dt className="font-semibold">{item.name}</dt>
                    {showUsedIn && (
                      <dd className="flex flex-wrap text-caption text-muted md:pt-px">
                        {evidence.length > 0 ? (
                          <>
                            <span className="mr-1">{t("skills.usedIn")}:</span>
                            <span className="block min-w-0 flex-1 basis-48">
                              {evidence.map((e, i) => (
                                <span key={i}>
                                  {i > 0 && ", "}
                                  {e}
                                </span>
                              ))}
                            </span>
                          </>
                        ) : (
                          <Pending hint={t("skills.hint.evidence")} />
                        )}
                      </dd>
                    )}
                  </div>
                );
              })}
            </dl>
          </Panel>
        ))}
    </div>
  );
}
