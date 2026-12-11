import Image from "next/image";
import type { Preview } from "@/data/projects";

export default function ProjectPreview({ preview }: { preview: Preview }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
      {preview.kind === "image" ? (
        <>
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover object-top opacity-85 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface/70 to-transparent"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="hero-grid-soft flex h-full flex-col font-mono text-[0.72rem] sm:text-[0.78rem]">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
            <span className="ml-2 text-[0.68rem] text-muted-2">{preview.title}</span>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-1.5 px-5 py-4 leading-relaxed">
            <p className="mb-1.5 truncate">
              <span className="text-emerald-400">$</span>{" "}
              <span className="text-foreground">{preview.command}</span>
            </p>
            {preview.lines.map(([key, value], i) => {
              const last = i === preview.lines.length - 1;
              return (
                <p key={key} className="flex gap-3">
                  <span className={`w-20 shrink-0 ${last ? "text-emerald-400" : "text-muted-2"}`}>
                    [{key}]
                  </span>
                  <span className={last ? "font-medium text-accent" : "text-muted"}>{value}</span>
                </p>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
