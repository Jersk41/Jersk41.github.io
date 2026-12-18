import { byGroup, homeFeatured, projects, type ProjectGroup } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

/** One panel per project. The section heading lives outside, in the page. */
export function ProjectList({ group, featured, compact }: { group?: ProjectGroup; featured?: boolean; compact?: boolean }) {
  const list = featured
    ? homeFeatured.flatMap((id) => projects.filter((p) => p.id === id))
    : byGroup(group ?? "cmcentre");
  return (
    <ul className="space-y-4">
      {list.map((p) => (
        <ProjectCard key={p.id} project={p} variant={featured ? "summary" : "full"} compact={compact} />
      ))}
    </ul>
  );
}
