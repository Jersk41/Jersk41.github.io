import { Link, useParams } from "react-router";
import { useLang, useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { pagePath } from "../lib/routes";
import { getCaseStudy, pickDoc } from "../content/caseStudies";
import { Markdown } from "../components/Markdown";
import { Pending } from "../components/Pending";
import { SHOW_PENDING } from "../lib/pending";
import { NotFound } from "./NotFound";

export function CaseStudyPage() {
  const { slug = "" } = useParams();
  const cs = getCaseStudy(slug);
  return cs ? <Found slug={slug} /> : <NotFound />;
}

function Found({ slug }: { slug: string }) {
  const lang = useLang();
  const t = useT();
  const { doc, docLang, fallback } = pickDoc(getCaseStudy(slug)!, lang);
  usePageHead(`${doc.title || t("cases.untitled")} - ${t("site.name")}`);

  return (
    <article className="mx-auto max-w-prose" lang={docLang}>
      <p>
        <Link to={pagePath(lang, "caseStudies")} lang={lang} className="touch text-caption text-secondary hover:text-accent focus-visible:text-accent">
          {t("cases.back")}
        </Link>
      </p>
      {fallback && (
        <p className="panel mt-4 px-4 py-3 text-caption text-muted" role="note" lang={lang} data-fallback-note>
          {t("cases.fallback")}
        </p>
      )}
      <h1 className="mt-6 text-h2">
        {doc.title || <Pending hint={t("cases.hint.title")} />}
      </h1>
      {(doc.summary || SHOW_PENDING) && (
        <p className="mt-4 text-muted">{doc.summary || <Pending hint={t("cases.hint.summary")} />}</p>
      )}
      <div className="prose-cs">
        <Markdown>{doc.body}</Markdown>
      </div>
    </article>
  );
}
