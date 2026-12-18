import { ExternalLink as Ext, Mail } from "lucide-react";
import { useT } from "../i18n";
import contacts from "../data/contacts.json";
import { Pending } from "./Pending";
import { SHOW_PENDING } from "../lib/pending";

type Contact = { id: string; text: string | null; url: string | null };

/** CV, GitHub, LinkedIn, email. Entries without a url are markers, shown in development only. */
export function ContactLinks({ only, primary }: { only?: string[]; primary?: string } = {}) {
  const t = useT();
  const all = contacts as Contact[];
  const picked = only ? only.flatMap((id) => all.filter((c) => c.id === id)) : all;
  const items = picked.filter((c) => c.url || SHOW_PENDING);
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label={t("home.links")}>
      {items.map((c) => {
        const label = c.id === "email" && c.text ? c.text : t(`contact.method.${c.id}`);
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
              className={c.id === primary ? "btn-primary" : "touch min-w-11 gap-1.5 text-secondary hover:text-accent focus-visible:text-accent"}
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
