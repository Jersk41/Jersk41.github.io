import { Mail, ExternalLink as Ext } from "lucide-react";
import { useT } from "../i18n";
import { usePageHead } from "../lib/usePageHead";
import contacts from "../data/contacts.json";
import { Panel } from "../components/Panel";
import { Pending } from "../components/Pending";

export function Contact() {
  const t = useT();
  usePageHead(`${t("contact.title")} - ${t("site.name")}`);

  return (
    <div className="stack-section">
      <section aria-labelledby="page-title">
        <h1 id="page-title" className="text-h2">
          {t("contact.title")}
        </h1>
        <p className="mt-3 prose-cs">
          <Pending hint={t("contact.hint.intro")} />
        </p>
      </section>
      <Panel title={t("contact.title")}>
        <ul>
          {contacts.map((c) => {
            const external = c.url.startsWith("http");
            return (
              <li key={c.id} className="flex flex-wrap items-baseline gap-x-4 border-t border-line py-2 first:border-t-0 first:pt-0 last:pb-0">
                <span className="w-24 font-mono text-label text-muted">{t(`contact.method.${c.id}`)}</span>
                <a
                  href={c.url}
                  className="touch gap-1.5 break-all"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {c.id === "email" ? <Mail size={14} aria-hidden="true" /> : <Ext size={14} aria-hidden="true" />}
                  {c.text}
                  {external && <span className="sr-only">({t("a11y.newTab")})</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
