import { ExternalLink as Icon } from "lucide-react";
import type { ReactNode } from "react";
import { useT } from "../i18n";

export function ExternalLink({ href, children, className = "touch gap-1.5" }: { href: string; children: ReactNode; className?: string }) {
  const t = useT();
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      {external && (
        <>
          <Icon size={14} aria-hidden="true" />
          <span className="sr-only">({t("a11y.newTab")})</span>
        </>
      )}
    </a>
  );
}
