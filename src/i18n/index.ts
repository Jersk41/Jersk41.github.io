import { createContext, useContext } from "react";
import en from "./en.json";
import id from "./id.json";
import type { Lang } from "../lib/routes";

export const dictionaries = { en, id } as const;
type Dict = typeof en;

export const LangContext = createContext<Lang>("en");

export function lookup(dict: unknown, key: string): string {
  let cur: unknown = dict;
  for (const part of key.split(".")) {
    if (cur && typeof cur === "object") cur = (cur as Record<string, unknown>)[part];
    else return key;
  }
  return typeof cur === "string" ? cur : key;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

export function useT() {
  const lang = useContext(LangContext);
  const dict: Dict = dictionaries[lang];
  return (key: string) => lookup(dict, key);
}
