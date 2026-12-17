import { Lock } from "lucide-react";
import { useLang, useT } from "../i18n";
import { projectText, type Project } from "../data/projects";
import { Pending } from "./Pending";
import { ExternalLink } from "./ExternalLink";

export function ProjectRow({ project }: { project: Project }) {
  const lang = useLang();
  const t = useT();
  const text = projectText(lang, project.id);
  const { repo } = project;
  const isOss = project.group === "oss";
  const hasDetail = project.group === "cmcentre";

  return (
    <li className="border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0">
      <h3 className="text-h3">{text.name ?? project.name}</h3>
      <p className="mt-1 text-caption text-muted">
        {text.summary ? text.summary : <Pending hint={t("projects.hint.summary")} />}
      </p>
      {hasDetail && text.role && (
        <p className="mt-2 text-caption">
          {t("projects.role")}: {text.role}
        </p>
      )}
      {hasDetail && text.points && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-caption">
          {text.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {project.technologies.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("projects.technologies")}>
          {project.technologies.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>
      ) : (
        !isOss && (
          <p className="mt-3">
            <Pending hint={t("projects.hint.tech")} />
          </p>
        )
      )}
      {(repo || project.links.length > 0) && (
        <div className="mt-2 flex flex-wrap items-center gap-x-6 text-caption">
          {repo?.status === "public" &&
            (repo.url ? (
              <ExternalLink href={repo.url}>{t("projects.repo")}</ExternalLink>
            ) : (
              <Pending hint={t("projects.repo")} />
            ))}
          {repo?.status === "private" && (
            <span className="touch gap-1.5 text-muted" data-repo-private>
              <Lock size={14} aria-hidden="true" />
              {t("projects.repoPrivate")}
            </span>
          )}
          {repo?.status === "unknown" && <Pending hint={t("projects.hint.repoStatus")} />}
          {project.links.map((l) => (
            <ExternalLink key={l.url} href={l.url}>
              {t(`projects.link.${l.kind}`)}
            </ExternalLink>
          ))}
        </div>
      )}
    </li>
  );
}
