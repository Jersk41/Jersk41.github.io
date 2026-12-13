import base from "./projects.json";
import en from "./projects.en.json";
import id from "./projects.id.json";
import type { Lang } from "../lib/routes";

export type ProjectGroup = "project" | "other" | "oss";
export interface Project {
  id: string;
  name: string;
  group: ProjectGroup;
  technologies: string[];
  repo: { url: string | null; public: boolean };
  links: { kind: "demo" | "page" | "community"; url: string }[];
}
export interface ProjectText {
  problem: string | null;
  contribution?: string | null;
}

export const projects = base as Project[];
const texts: Record<Lang, Record<string, ProjectText>> = { en, id };
export const projectText = (lang: Lang, id: string): ProjectText => texts[lang][id] ?? { problem: null };
export const byGroup = (...g: ProjectGroup[]) => projects.filter((p) => g.includes(p.group));
