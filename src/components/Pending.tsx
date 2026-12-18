import { useT } from "../i18n";
import { SHOW_PENDING } from "../lib/pending";

/** Visible marker for text that the owner has not delivered yet. Hidden in the public build. */
export function Pending({ hint }: { hint: string }) {
  const t = useT();
  if (!SHOW_PENDING) return null;
  return (
    <span className="pending" data-pending>
      [{t("pending.prefix")}: {hint}]
    </span>
  );
}
