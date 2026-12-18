import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import { ContactLinks } from "../components/ContactLinks";

export function Contact() {
  const t = useT();
  usePageHead(`${t("contact.title")} - ${t("site.name")}`);

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("contact.title")}
        </h1>
        <p className="mt-3 prose-cs">{t("contact.intro")}</p>
        <div className="mt-4">
          <ContactLinks only={["email", "linkedin", "github"]} />
        </div>
      </section>
    </div>
  );
}
