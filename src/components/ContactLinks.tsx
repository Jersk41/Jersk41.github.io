import { ExternalLink as Ext, Mail } from "lucide-react";
import { useT } from "../i18n";
import contacts from "../data/contacts.json";
import { Pending } from "./Pending";
import { SHOW_PENDING } from "../lib/pending";

type Contact = { id: string; text: string | null; url: string | null };

/** CV, GitHub, LinkedIn, email. Entries without a url are markers, shown in development only. */
export function ContactLinks() {
  const t = useT();
  const items = (contacts as Contact[]).filter((c) => c.url || SHOW_PENDING);
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-1" aria-label={t("home.links")}>
      {items.map((c) => {
        const label = t(`contact.method.${c.id}`);
        if (!c.url) {
          return (
            <li key={c.id}>
              <Pending hint={label} />
            </li>
          );
        }
        const external = c.url.startsWith("http");
        return (
          <li key={c.id}>
            <a
              href={c.url}
              className="touch gap-1.5"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {c.id === "email" ? <Mail size={14} aria-hidden="true" /> : <Ext size={14} aria-hidden="true" />}
              {label}
              {external && <span className="sr-only">({t("a11y.newTab")})</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
