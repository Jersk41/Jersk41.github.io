import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { Pending } from "../components/Pending";
import { CaseStudyList } from "../components/CaseStudyList";
import { SHOW_PENDING } from "../lib/pending";

export function CaseStudies() {
  const t = useT();
  usePageHead(`${t("cases.title")} - ${t("site.name")}`);

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("cases.title")}
        </h1>
        {SHOW_PENDING && (
          <p className="mt-3 prose-cs">
            <Pending hint={t("cases.hint.intro")} />
          </p>
        )}
        <div className="mt-6">
          <CaseStudyList level={2} />
        </div>
      </section>
    </div>
  );
}
