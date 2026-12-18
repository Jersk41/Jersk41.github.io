import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { Markdown } from "../components/Markdown";
import en from "../content/about/en.md?raw";
import id from "../content/about/id.md?raw";

const docs = { en, id };

export function About() {
  const lang = useLang();
  const t = useT();
  usePageHead(`${t("about.title")} - ${t("site.name")}`);
  return (
    <div className="page-stack">
      <section aria-labelledby="page-title" className="max-w-prose">
        <h1 id="page-title" className="text-h2">
          {t("about.title")}
        </h1>
        <div className="prose-cs prose-page mt-3">
          <Markdown>{docs[lang]}</Markdown>
        </div>
      </section>
    </div>
  );
}
