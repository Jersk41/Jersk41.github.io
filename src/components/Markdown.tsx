import ReactMarkdown from "react-markdown";
import type { ReactNode } from "react";
import { Pending } from "./Pending";

const MARKER = /^\[(?:Text pending|Teks menunggu): (.+)\]$/;

/** A paragraph that is only a pending marker is shown with the shared marker style. */
function Paragraph({ children }: { children?: ReactNode }) {
  const only = Array.isArray(children) ? (children.length === 1 ? children[0] : null) : children;
  const m = typeof only === "string" ? MARKER.exec(only) : null;
  return <p>{m ? <Pending hint={m[1]} /> : children}</p>;
}

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      components={{
        p: Paragraph,
        a: ({ href, children }) => {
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
