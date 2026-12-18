import { useState } from "react";
import { Link, useLocation } from "react-router";
import { X } from "lucide-react";
import { dictionaries, lookup, useLang } from "../i18n";
import { switchLangPath, type Lang } from "../lib/routes";

const KEY = "lang-suggestion-dismissed";

/** Suggests the other language when the browser prefers it. Never navigates by itself. */
export function LangSuggestion() {
  const lang = useLang();
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) === "1";
    } catch {
      return false;
    }
  });

  const preferred: Lang | null = (() => {
    if (typeof navigator === "undefined") return null;
    for (const l of navigator.languages ?? [navigator.language]) {
      const code = l.toLowerCase().slice(0, 2);
      if (code === "en" || code === "id") return code;
    }
    return null;
  })();

  if (hidden || !preferred || preferred === lang) return null;
  const dict = dictionaries[preferred];

  return (
    <aside aria-label={lookup(dict, "lang.suggestLabel")} className="border-b border-line bg-surface">
      <div className="page flex items-center justify-between gap-4 text-caption" lang={preferred}>
        <p>
          <Link to={switchLangPath(pathname, preferred)} hrefLang={preferred} className="touch">
            {lookup(dict, "lang.suggest")}
          </Link>
        </p>
        <button
          type="button"
          className="touch min-w-11 justify-center text-muted hover:text-fg"
          aria-label={lookup(dict, "a11y.dismiss")}
          onClick={() => {
            try {
              sessionStorage.setItem(KEY, "1");
            } catch {
              /* storage unavailable */
            }
            setHidden(true);
          }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
