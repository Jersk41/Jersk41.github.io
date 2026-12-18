import ReactMarkdown from "react-markdown";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { Pending } from "./Pending";
import { SHOW_PENDING } from "../lib/pending";

const MARKER = /^\[(?:Text pending|Teks menunggu): (.+)\]$/;

/** A paragraph that is only a pending marker uses the shared marker style, and is dropped in the public build. */
function Paragraph({ children }: { children?: ReactNode }) {
  const only = Array.isArray(children) ? (children.length === 1 ? children[0] : null) : children;
  const m = typeof only === "string" ? MARKER.exec(only) : null;
  if (m) return SHOW_PENDING ? <p><Pending hint={m[1]} /></p> : null;
  return <p>{children}</p>;
}

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      components={{
        p: Paragraph,
        a: ({ href, children }) => {
          if (href?.startsWith("/")) return <Link to={href}>{children}</Link>;
          const external = !!href && /^https?:/.test(href);
          return (
            <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {children}
            </a>
          );
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
