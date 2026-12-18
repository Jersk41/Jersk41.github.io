import { Link } from "react-router";
import { useLang, useT } from "../i18n";
import { pagePath } from "../lib/routes";
import { caseStudies, pickDoc } from "../content/caseStudies";
import { Pending } from "./Pending";
import { SHOW_PENDING } from "../lib/pending";

/** One panel per case study. The section heading lives outside, in the page. */
export function CaseStudyList({ level = 3 }: { level?: 2 | 3 }) {
  const H = `h${level}` as "h2" | "h3";
  const lang = useLang();
  const t = useT();
  return (
    <ul className="space-y-4">
      {caseStudies.map((cs) => {
        const { doc, docLang } = pickDoc(cs, lang);
        return (
          <li key={cs.slug} className="panel p-4">
            <H className="text-h3">
              <Link to={pagePath(lang, "caseStudy", cs.slug)} lang={docLang}>
                {doc.title || <Pending hint={t("cases.hint.title")} />}
              </Link>
            </H>
            {(doc.summary || SHOW_PENDING) && (
              <p className="mt-1 text-caption text-muted" lang={docLang}>
                {doc.summary || <Pending hint={t("cases.hint.summary")} />}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
