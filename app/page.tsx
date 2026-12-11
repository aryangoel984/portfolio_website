import Image from "next/image";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ExperienceItem from "@/components/ExperienceItem";
import ProjectCard from "@/components/ProjectCard";
import MoreProjects from "@/components/MoreProjects";
import AchievementRow from "@/components/AchievementRow";
import SkillsSection from "@/components/SkillsSection";
import CopyButton from "@/components/CopyButton";
import { ArrowUpRight, GithubIcon, LinkedinIcon, CodeIcon, FileIcon } from "@/components/Icons";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { education } from "@/data/education";
import { siteConfig } from "@/data/siteConfig";

const contactLinks = [
  { href: siteConfig.github, label: "GitHub", Icon: GithubIcon },
  { href: siteConfig.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: siteConfig.leetcode, label: "LeetCode", Icon: CodeIcon },
  { href: siteConfig.codolio, label: "Codolio", Icon: CodeIcon },
  { href: siteConfig.resumeUrl, label: "Resume", Icon: FileIcon },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── Experience ── */}
      <section id="experience" className="section border-b border-border">
        <div className="container-site">
          <Reveal>
            <SectionHeading index="01" label="experience" title="Where I've shipped" />
          </Reveal>
          <div className="space-y-12">
            {experience.map((item) => (
              <Reveal key={item.company}>
                <ExperienceItem item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="section border-b border-border">
        <div className="container-site">
          <Reveal>
            <SectionHeading index="02" label="projects" title="Things I've built" />
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.name}>
                <ProjectCard project={p} index={i + 1} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <MoreProjects />
          </Reveal>
        </div>
      </section>

      {/* ── Achievements ── */}
      <section id="achievements" className="section border-b border-border">
        <div className="container-site">
          <Reveal>
            <SectionHeading index="03" label="achievements" title="Wins & rankings" />
          </Reveal>
          <Reveal>
            <div className="divide-y divide-border border-y border-border">
              {achievements.map((a) => (
                <AchievementRow key={a.title} item={a} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Stack ── */}
      <section id="stack" className="section border-b border-border">
        <div className="container-site">
          <Reveal>
            <SectionHeading index="04" label="stack" title="Tools I work with" />
          </Reveal>
          <Reveal>
            <SkillsSection />
          </Reveal>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="section border-b border-border">
        <div className="container-site">
          <Reveal>
            <SectionHeading index="05" label="about" title="A bit about me" />
          </Reveal>
          <Reveal>
            <div className="grid gap-10 md:grid-cols-[14rem_1fr] md:gap-12">
              <div className="relative aspect-[4/5] w-full max-w-[14rem] overflow-hidden rounded-xl border border-border">
                <Image
                  src={siteConfig.headshot}
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  sizes="224px"
                  className="object-cover grayscale transition duration-500 hover:grayscale-0"
                />
              </div>
              <div>
                <div className="space-y-4 text-[0.95rem] leading-relaxed text-muted">
                  {siteConfig.bio.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
                <p className="mb-3 mt-8 font-mono text-xs text-muted">{"// education"}</p>
                <ul className="divide-y divide-border border-y border-border">
                  {education.map((e) => (
                    <li
                      key={e.degree}
                      className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 py-3 text-sm sm:grid-cols-[1fr_auto_5rem]"
                    >
                      <span>
                        <span className="text-foreground">{e.degree}</span>
                        <span className="block text-xs text-muted">{e.institution}</span>
                      </span>
                      <span className="font-mono text-foreground">{e.score}</span>
                      <span className="hidden text-right font-mono text-xs text-muted-2 sm:block">
                        {e.duration}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="section">
        <div className="container-site">
          <Reveal>
            <SectionHeading index="06" label="contact" title="Let's build something" />
          </Reveal>
          <Reveal>
            <p className="max-w-xl text-lg text-muted">
              Open to SDE and full-stack roles, especially work involving AI systems.
              Based in {siteConfig.location}, happy to work remote or hybrid.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-xl text-foreground underline decoration-border underline-offset-8 transition-colors hover:decoration-accent sm:text-2xl"
              >
                {siteConfig.email}
              </a>
              <CopyButton value={siteConfig.email} />
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {contactLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-sm text-muted transition-colors hover:border-border-hover hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  <ArrowUpRight className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
