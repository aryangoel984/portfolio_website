import { siteConfig } from "@/data/siteConfig";
import {
  ArrowUpRight,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "@/components/Icons";

const stats = [
  { value: "8.74", label: "CGPA · DTU" },
  { value: "400+", label: "LeetCode solved" },
  { value: "4×", label: "Hackathon podiums & finals" },
  { value: "98.5", label: "JEE Mains %ile" },
];

const terminal = [
  { cmd: "whoami", out: ["aryan goel · software engineer"] },
  {
    cmd: "cat stack.txt",
    out: ["python  typescript  c++", "fastapi  langgraph  next.js", "postgres  qdrant  aws"],
  },
  { cmd: "status", out: ["shipping RAG + agentic systems"], accent: true },
];

const socials = [
  { href: siteConfig.github, label: "GitHub", Icon: GithubIcon },
  { href: siteConfig.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: `mailto:${siteConfig.email}`, label: "Email", Icon: MailIcon },
];

export default function Hero() {
  return (
    <section id="top" className="relative -mt-16 overflow-hidden border-b border-border pt-16">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-site relative grid items-center gap-12 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:pb-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 font-mono text-xs text-muted">
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {siteConfig.status}
          </div>

          <h1 className="mt-6 text-5xl font-semibold tracking-tighter text-foreground sm:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>
          <p className="mt-5 max-w-lg text-xl leading-snug text-muted sm:text-2xl text-balance">
            I build <span className="text-foreground">AI systems</span> and the{" "}
            <span className="text-foreground">backends</span> that run them.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              View work <ArrowUpRight />
            </a>
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-hover"
            >
              Resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="card overflow-hidden font-mono text-[0.8rem] shadow-2xl shadow-black/40">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
            <span className="ml-2 text-[0.7rem] text-muted-2">zsh: ~/aryan</span>
          </div>
          <div className="space-y-3 p-5 leading-relaxed">
            {terminal.map((block, i) => (
              <div
                key={block.cmd}
                className="animate-fade-in"
                style={{ animationDelay: `${i * 180}ms` }}
              >
                <p>
                  <span className="text-emerald-400">$</span>{" "}
                  <span className="text-foreground">{block.cmd}</span>
                </p>
                {block.out.map((line) => (
                  <p key={line} className={block.accent ? "text-accent" : "text-muted"}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
            <p>
              <span className="text-emerald-400">$</span>{" "}
              <span className="animate-caret text-foreground">▍</span>
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-border">
        <dl className="container-site grid grid-cols-2 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 sm:px-6 ${i > 0 ? "sm:border-l sm:border-border" : ""} ${
                i % 2 === 1 ? "border-l border-border pl-5 sm:pl-6" : ""
              } ${i < 2 ? "border-b border-border sm:border-b-0" : ""} ${i === 0 ? "sm:pl-0" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-2xl font-medium tracking-tight text-foreground">
                {s.value}
              </dd>
              <dd className="mt-1 text-xs text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
