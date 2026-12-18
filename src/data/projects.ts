import base from "./projects.json";
import en from "./projects.en.json";
import id from "./projects.id.json";
import type { Lang } from "../lib/routes";

export type ProjectGroup = "cmcentre" | "other";
export type RepoStatus = "public" | "private" | "unknown";
export interface Project {
  id: string;
  name: string;
  group: ProjectGroup;
  technologies: string[];
  /** null = no repository line is shown at all. */
  repo: { url: string | null; status: RepoStatus } | null;
  /** Rendered as a single line instead of a full card. */
  compact?: boolean;
  links: { kind: "demo" | "page" | "community"; url: string }[];
}
/** null or missing fields render a "text pending" marker. */
export interface ProjectText {
  name?: string;
  summary?: string | null;
  role?: string | null;
  points?: string[] | null;
}

export const projects = base as Project[];
const texts = { en, id } as Record<Lang, Record<string, ProjectText>>;
export const projectText = (lang: Lang, id: string): ProjectText => texts[lang][id] ?? {};
export const byGroup = (...g: ProjectGroup[]) => projects.filter((p) => g.includes(p.group));
