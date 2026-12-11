import { siteConfig } from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-site flex flex-col gap-2 py-8 font-mono text-xs text-muted-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <p>
          built with next.js + tailwind · press{" "}
          <kbd className="rounded border border-border px-1 text-muted">⌘K</kbd> to navigate
        </p>
      </div>
    </footer>
  );
}
