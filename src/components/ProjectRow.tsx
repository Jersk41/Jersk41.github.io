import { Lock } from "lucide-react";
import { useLang, useT } from "../i18n";
import { projectText, type Project } from "../data/projects";
import { Pending } from "./Pending";
import { ExternalLink } from "./ExternalLink";

export function ProjectRow({ project }: { project: Project }) {
  const lang = useLang();
  const t = useT();
  const text = projectText(lang, project.id);
  const isOss = project.group === "oss";
  const body = isOss ? text.contribution : text.problem;
  const { repo } = project;

  return (
    <li className="border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0">
      <h3 className="text-h3">{project.name}</h3>
      <p className="mt-1 text-caption text-muted">
        {body ? body : <Pending hint={t(isOss ? "projects.hint.contribution" : "projects.hint.problem")} />}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("projects.technologies")}>
        {project.technologies.map((tech) => (
          <li key={tech} className="tag">
            {tech}
          </li>
        ))}
      </ul>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 text-caption">
        {repo.public && repo.url ? (
          <ExternalLink href={repo.url}>{t("projects.repo")}</ExternalLink>
        ) : (
          <span className="touch gap-1.5 text-muted" data-repo-unavailable>
            <Lock size={14} aria-hidden="true" />
            {t("projects.repoUnavailable")}
          </span>
        )}
        {project.links.map((l) => (
          <ExternalLink key={l.url} href={l.url}>
            {t(`projects.link.${l.kind}`)}
          </ExternalLink>
        ))}
      </div>
    </li>
  );
}
