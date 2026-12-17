import { useT } from "../i18n";

/** Visible marker for text that the owner has not delivered yet. Never put real copy here. */
export function Pending({ hint }: { hint: string }) {
  const t = useT();
  return (
    <span className="pending" data-pending>
      [{t("pending.prefix")}: {hint}]
    </span>
  );
}
