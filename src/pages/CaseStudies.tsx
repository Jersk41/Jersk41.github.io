import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { CaseStudyList } from "../components/CaseStudyList";

export function CaseStudies() {
  const t = useT();
  usePageHead(`${t("cases.title")} - ${t("site.name")}`);

  return (
    <div className="page-stack">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("cases.title")}
        </h1>
      </section>

      <div>
        <CaseStudyList level={2} />
      </div>
    </div>
  );
}
