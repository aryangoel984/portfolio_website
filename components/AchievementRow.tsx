import type { Achievement } from "@/data/achievements";
import { ArrowUpRight } from "@/components/Icons";

export default function AchievementRow({ item }: { item: Achievement }) {
  const content = (
    <>
      <span className="font-mono text-xl font-medium tracking-tight text-accent sm:text-2xl">
        {item.rank}
      </span>
      <span>
        <span className="block font-medium text-foreground">{item.title}</span>
        <span className="block text-sm text-muted">{item.detail}</span>
      </span>
      <span className="hidden items-center gap-2 font-mono text-xs text-muted-2 sm:flex">
        {item.date}
        {item.url && (
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        )}
      </span>
    </>
  );

  const cls =
    "group grid grid-cols-[6rem_1fr] items-center gap-4 py-5 sm:grid-cols-[8rem_1fr_auto] sm:gap-6";

  return item.url ? (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} -mx-3 rounded-lg px-3 transition-colors hover:bg-surface`}
    >
      {content}
    </a>
  ) : (
    <div className={`${cls} -mx-3 px-3`}>{content}</div>
  );
}
