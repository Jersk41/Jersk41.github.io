import type { ReactNode } from "react";
import { LangContext } from ".";
import type { Lang } from "../lib/routes";

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}
