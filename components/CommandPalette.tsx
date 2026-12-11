"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sections } from "@/data/nav";
import { siteConfig } from "@/data/siteConfig";

type Command = {
  id: string;
  label: string;
  group: "Navigate" | "Links" | "Actions";
  hint?: string;
  run: () => void;
};

function openUrl(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      { id: "top", label: "Home", group: "Navigate", run: () => (location.hash = "top") },
      ...sections.map((s) => ({
        id: s.id,
        label: s.label,
        group: "Navigate" as const,
        run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
      })),
      { id: "resume", label: "Open resume", group: "Links", hint: "pdf", run: () => openUrl(siteConfig.resumeUrl) },
      { id: "github", label: "GitHub", group: "Links", hint: "aryangoel984", run: () => openUrl(siteConfig.github) },
      { id: "linkedin", label: "LinkedIn", group: "Links", run: () => openUrl(siteConfig.linkedin) },
      { id: "leetcode", label: "LeetCode", group: "Links", run: () => openUrl(siteConfig.leetcode) },
      { id: "codolio", label: "Coding profile (Codolio)", group: "Links", run: () => openUrl(siteConfig.codolio) },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        hint: siteConfig.email,
        run: () => {
          navigator.clipboard?.writeText(siteConfig.email).then(
            () => {
              setToast("Email copied to clipboard");
              setTimeout(() => setToast(""), 1800);
            },
            () => {},
          );
        },
      },
      {
        id: "send-email",
        label: "Send an email",
        group: "Actions",
        run: () => (location.href = `mailto:${siteConfig.email}`),
      },
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  function execute(cmd: Command | undefined) {
    if (!cmd) return;
    close();
    // Let the dialog unmount before scrolling.
    requestAnimationFrame(cmd.run);
  }

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[selected]);
    } else if (e.key === "Escape") {
      close();
    }
  }

  let lastGroup = "";

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="animate-fade-in w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/60"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <span className="font-mono text-sm text-accent">›</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelected(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="h-12 w-full bg-transparent text-sm text-foreground placeholder:text-muted-2 focus:outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[0.65rem] text-muted">
                esc
              </kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-muted">No results.</li>
              )}
              {filtered.map((cmd, i) => {
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                return (
                  <li key={cmd.id}>
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[0.65rem] uppercase tracking-wider text-muted-2">
                        {header}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === selected}
                      onMouseEnter={() => setSelected(i)}
                      onClick={() => execute(cmd)}
                      className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
                        i === selected ? "bg-surface-2 text-foreground" : "text-muted"
                      }`}
                    >
                      <span>{cmd.label}</span>
                      {cmd.hint && (
                        <span className="font-mono text-xs text-muted-2">{cmd.hint}</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
      {toast && (
        <div className="animate-fade-in fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-md border border-border bg-surface px-4 py-2 font-mono text-xs text-foreground shadow-xl">
          {toast}
        </div>
      )}
    </>
  );
}
