"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/nav";
import { siteConfig } from "@/data/siteConfig";
import { SearchIcon } from "@/components/Icons";

export function openCommandPalette() {
  window.dispatchEvent(new Event("open-command-palette"));
}

export default function Navbar() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-border bg-background/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="container-site flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-mono text-sm font-medium text-foreground"
        >
          <span className="text-accent">~/</span>aryan-goel
          <span className="animate-caret text-accent">_</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                active === s.id
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {s.label}
            </a>
          ))}
          <button
            type="button"
            onClick={openCommandPalette}
            className="ml-2 inline-flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-border-hover hover:text-foreground"
            aria-label="Open command palette"
          >
            <SearchIcon className="h-3.5 w-3.5" />
            <kbd className="font-mono">⌘K</kbd>
          </button>
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Resume
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCommandPalette}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted"
            aria-label="Open command palette"
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border font-mono text-sm text-foreground"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border md:hidden">
          <div className="container-site flex flex-col py-3">
            {sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 py-2.5 text-sm text-muted hover:text-foreground"
              >
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.label}
              </a>
            ))}
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-md bg-foreground px-3 py-2 text-center text-sm font-medium text-background"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
