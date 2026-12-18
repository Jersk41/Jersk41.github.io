import { byGroup, type ProjectGroup } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

/** One panel per project. The section heading lives outside, in the page. */
export function ProjectList({ group }: { group: ProjectGroup }) {
  return (
    <ul className="space-y-4">
      {byGroup(group).map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </ul>
  );
}
