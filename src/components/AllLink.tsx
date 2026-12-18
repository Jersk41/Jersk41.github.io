import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** "All ..." link at the end of a home section. */
export function AllLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="touch gap-1.5">
      {children}
      <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}
