import type { Project } from "@/data/projects";
import RichText from "@/components/RichText";
import ProjectPreview from "@/components/ProjectPreview";
import { ArrowUpRight, GithubIcon } from "@/components/Icons";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden">
      <ProjectPreview preview={project.preview} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-muted-2">
              <span className="text-accent">
                {String(index).padStart(2, "0")}
              </span>{" "}
              · {project.date}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
              {project.name}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source on GitHub`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-background hover:text-foreground"
            >
              <GithubIcon />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="inline-flex h-8 items-center gap-1 rounded-md px-2 font-mono text-xs text-muted transition-colors hover:bg-background hover:text-foreground"
              >
                live <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
          {project.tagline}
        </p>

        <dl className="mt-5 grid grid-cols-3 divide-x divide-border rounded-lg border border-border bg-background/60">
          {project.metrics.map((m) => (
            <div key={m.label} className="px-3 py-3">
              <dd className="font-mono text-lg font-medium tracking-tight text-foreground">
                {m.value}
              </dd>
              <dt className="mt-0.5 text-[0.7rem] leading-tight text-muted">
                {m.label}
              </dt>
            </div>
          ))}
        </dl>

        <details className="group/details mt-4">
          <summary className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent">
            <span className="transition-transform group-open/details:rotate-90">
              ›
            </span>
            <span className="group-open/details:hidden">how it works</span>
            <span className="hidden group-open/details:inline">
              hide details
            </span>
          </summary>
          <ul className="mt-3 space-y-2.5">
            {project.bullets.map((b) => (
              <li
                key={b}
                className="flex gap-2.5 text-sm leading-relaxed text-muted"
              >
                <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-muted-2" />
                <span>
                  <RichText text={b} />
                </span>
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.stack.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
