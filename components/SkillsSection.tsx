import { skillGroups, codingStats } from "@/data/skills";
import { siteConfig } from "@/data/siteConfig";
import { ArrowUpRight } from "@/components/Icons";

export default function SkillsSection() {
  return (
    <div className="card overflow-hidden">
      <div className="divide-y divide-border">
        {skillGroups.map((g) => (
          <div
            key={g.label}
            className="grid gap-3 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:items-center sm:px-6"
          >
            <p className="font-mono text-xs text-muted">{`// ${g.label}`}</p>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="grid gap-3 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:items-center sm:px-6">
          <p className="font-mono text-xs text-muted">{"// problem solving"}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {codingStats.map((s) => (
              <span key={s.label} className="text-muted">
                <span className="font-mono text-foreground">{s.value}</span> {s.label}
              </span>
            ))}
            <a
              href={siteConfig.codolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:text-accent-hover"
            >
              coding profile <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
