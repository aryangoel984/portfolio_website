import { moreProjects } from "@/data/projects";
import { ArrowUpRight, GithubIcon } from "@/components/Icons";

export default function MoreProjects() {
  return (
    <div className="mt-14">
      <p className="mb-4 font-mono text-xs text-muted">{"// more projects"}</p>
      <ul className="divide-y divide-border border-y border-border">
        {moreProjects.map((p) => (
          <li
            key={p.name}
            className="grid gap-2 py-4 sm:grid-cols-[14rem_1fr_auto] sm:items-center sm:gap-6"
          >
            <span className="text-sm font-medium text-foreground">{p.name}</span>
            <span className="text-sm text-muted">
              {p.tagline}{" "}
              <span className="font-mono text-xs text-muted-2">
                {p.stack.join(" · ")}
              </span>
            </span>
            <span className="flex items-center gap-3 font-mono text-xs">
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} on GitHub`}
                className="text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="h-3.5 w-3.5" />
              </a>
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-muted transition-colors hover:text-foreground"
                >
                  live <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
