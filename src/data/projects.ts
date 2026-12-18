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
  /** "minor" renders a compact card: no points, at most two technology tags. */
  weight?: "minor";
  links: { kind: "demo" | "page" | "community" | "product"; url: string }[];
}
/** null or missing fields render a "text pending" marker. */
export interface ProjectText {
  name?: string;
  summary?: string | null;
  role?: string | null;
  points?: string[] | null;
  /** Years active, e.g. "2025 to present". */
  period?: string;
}

export const projects = base as Project[];
const texts = { en, id } as Record<Lang, Record<string, ProjectText>>;
export const projectText = (lang: Lang, id: string): ProjectText => texts[lang][id] ?? {};
export const byGroup = (...g: ProjectGroup[]) => projects.filter((p) => g.includes(p.group));
/** Projects shown on the home page, in this order, as compact summary cards. */
export const homeFeatured = ["siap", "disfo", "pos"];
