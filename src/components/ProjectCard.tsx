import { Globe } from "lucide-react";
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

function ProductButton({ url, name, plain = false }: { url: string; name: string; plain?: boolean }) {
  const t = useT();
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={plain ? "touch gap-1.5" : "btn-secondary"} data-product-link>
      <Globe size={14} aria-hidden="true" />
      <span>{t("projects.link.product")}</span>
      <span className="sr-only">: {name} ({t("a11y.newTab")})</span>
    </a>
  );
}

export function ProjectCard({ project, variant = "full", compact: light }: { project: Project; variant?: "full" | "summary"; compact?: boolean }) {
  const lang = useLang();
  const t = useT();
  const text = projectText(lang, project.id);
  const { repo } = project;
  const isPublic = repo?.status === "public";
  const detailed = project.group === "cmcentre";
  const name = text.name ?? project.name;

  if (variant === "summary") {
    const product = project.links.find((l) => l.kind === "product");
    return (
      <li id={project.id} className="panel scroll-mt-8 p-4">
        <h3 className={light ? "text-body font-semibold" : "text-h3"}>{name}</h3>
        {text.period && <p className="mt-0.5 font-mono text-label text-muted">{text.period}</p>}
        {text.summary ? (
          <p className="measure mt-1 text-caption text-secondary">{text.summary}</p>
        ) : (
          SHOW_PENDING && (
            <p className="mt-1 text-caption text-muted">
              <Pending hint={t("projects.hint.summary")} />
            </p>
          )
        )}
        {product && light && (
          <p className="mt-1 text-caption">
            <ProductButton url={product.url} name={name} plain />
          </p>
        )}
        {product && !light && (
          <div className="mt-2">
            <ProductButton url={product.url} name={name} />
          </div>
        )}
      </li>
    );
  }

  if (project.compact) {
    return (
      <li id={project.id} className="panel scroll-mt-8 px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h3 className="text-h3">{name}</h3>
          {isPublic && <OpenSourceBadge />}
          {text.summary && <p className="text-caption text-secondary">{text.summary}</p>}
          {isPublic && repo.url && <ExternalLink href={repo.url} className="btn-link">{t("projects.repo")}</ExternalLink>}
        </div>
      </li>
    );
  }

  const minor = project.weight === "minor";
  const technologies = minor ? project.technologies.slice(0, 2) : project.technologies;
  const showTech = technologies.length > 0 || SHOW_PENDING;
  const showLinks = (isPublic && repo.url) || project.links.length > 0;

  return (
    <li id={project.id} className="panel scroll-mt-8 p-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="text-h3">{name}</h3>
        {isPublic && <OpenSourceBadge />}
      </div>
      {text.period && <p className="mt-0.5 font-mono text-label text-muted">{text.period}</p>}
      {text.summary ? (
        <p className="measure mt-1 text-caption text-secondary">{text.summary}</p>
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
      {detailed && !minor && text.points && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-caption">
          {text.points.map((p) => (
            <li key={p} className="measure">{p}</li>
          ))}
        </ul>
      )}
      {showTech &&
        (technologies.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label={t("projects.technologies")}>
            {technologies.map((tech) => (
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
          {project.links.map((l) =>
            l.kind === "product" ? (
              <ProductButton key={l.url} url={l.url} name={name} />
            ) : (
              <ExternalLink key={l.url} href={l.url}>
                {t(`projects.link.${l.kind}`)}
              </ExternalLink>
            ),
          )}
        </div>
      )}
    </li>
  );
}
