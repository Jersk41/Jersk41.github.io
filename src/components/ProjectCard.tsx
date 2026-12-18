import { useLang, useT } from "../i18n";
import { projectText, type Project } from "../data/projects";
import { Pending } from "./Pending";
import { ExternalLink } from "./ExternalLink";
import { SHOW_PENDING } from "../lib/pending";

/** Open source badge: only repositories marked public get one. */
function OpenSourceBadge() {
  const t = useT();
  return <span className="tag">{t("projects.badge.openSource")}</span>;
}

export function ProjectCard({ project }: { project: Project }) {
  const lang = useLang();
  const t = useT();
  const text = projectText(lang, project.id);
  const { repo } = project;
  const isPublic = repo?.status === "public";
  const detailed = project.group === "cmcentre";
  const name = text.name ?? project.name;

  if (project.compact) {
    return (
      <li id={project.id} className="panel scroll-mt-8 px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h3 className="text-h3">{name}</h3>
          {isPublic && <OpenSourceBadge />}
          {text.summary && <p className="text-caption text-muted">{text.summary}</p>}
          {isPublic && repo.url && <ExternalLink href={repo.url} className="btn-link">{t("projects.repo")}</ExternalLink>}
        </div>
      </li>
    );
  }

  const showTech = project.technologies.length > 0 || SHOW_PENDING;
  const showLinks = (isPublic && repo.url) || project.links.length > 0;

  return (
    <li id={project.id} className="panel scroll-mt-8 p-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="text-h3">{name}</h3>
        {isPublic && <OpenSourceBadge />}
      </div>
      {text.summary ? (
        <p className="mt-1 text-caption text-muted">{text.summary}</p>
      ) : (
        SHOW_PENDING && (
          <p className="mt-1 text-caption text-muted">
            <Pending hint={t("projects.hint.summary")} />
          </p>
        )
      )}
      {detailed && text.role && (
        <p className="mt-2 text-caption">
          {t("projects.role")}: {text.role}
        </p>
      )}
      {detailed && text.points && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-caption">
          {text.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {showTech &&
        (project.technologies.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("projects.technologies")}>
            {project.technologies.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3">
            <Pending hint={t("projects.hint.tech")} />
          </p>
        ))}
      {showLinks && (
        <div className="mt-2 flex flex-wrap items-center gap-x-6 text-caption">
          {isPublic && repo.url && <ExternalLink href={repo.url} className="btn-link">{t("projects.repo")}</ExternalLink>}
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
