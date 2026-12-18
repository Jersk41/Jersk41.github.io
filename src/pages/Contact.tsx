import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { Pending } from "../components/Pending";
import { ContactLinks } from "../components/ContactLinks";
import { SHOW_PENDING } from "../lib/pending";

export function Contact() {
  const t = useT();
  usePageHead(`${t("contact.title")} - ${t("site.name")}`);

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("contact.title")}
        </h1>
        {SHOW_PENDING && (
          <p className="mt-3 prose-cs">
            <Pending hint={t("contact.hint.intro")} />
          </p>
        )}
        <div className="mt-4">
          <ContactLinks />
        </div>
      </section>
    </div>
  );
}
