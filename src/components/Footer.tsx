import { useT } from "../i18n";
import { ExternalLink } from "./ExternalLink";

export function Footer() {
  const t = useT();
  return (
    <footer className="mt-24 border-t border-line">
      <div className="page flex flex-wrap items-center justify-between gap-x-6 py-4 font-mono text-label text-muted">
        <span>{t("site.name")}</span>
        <ExternalLink href="https://github.com/Jersk41/Jersk41.github.io">{t("footer.source")}</ExternalLink>
      </div>
    </footer>
  );
}
