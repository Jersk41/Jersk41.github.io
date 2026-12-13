import { useId, type ReactNode } from "react";

export function Panel({ title, children, level = 2 }: { title: string; children: ReactNode; level?: 2 | 3 }) {
  const id = useId();
  const H = `h${level}` as "h2" | "h3";
  return (
    <section aria-labelledby={id} className="panel">
      <H id={id} className="panel-label border-b border-line px-4 py-2">
        {title}
      </H>
      <div className="p-4">{children}</div>
    </section>
  );
}
