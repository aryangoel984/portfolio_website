import type { ExperienceItem as Item } from "@/data/experience";
import RichText from "@/components/RichText";

export default function ExperienceItem({ item }: { item: Item }) {
  return (
    <article className="grid gap-6 md:grid-cols-[13rem_1fr] md:gap-10">
      <div>
        <p className="font-mono text-xs text-muted">{item.duration}</p>
        <h3 className="mt-2 text-lg font-semibold text-foreground">{item.company}</h3>
        <p className="text-sm text-accent">{item.role}</p>
      </div>
      <div>
        <ul className="space-y-3">
          {item.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
              <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-muted-2" />
              <span>
                <RichText text={b} />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {item.techStack.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
