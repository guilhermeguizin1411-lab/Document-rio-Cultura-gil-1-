import { content } from "@/data/content";

export function Footer() {
  const f = content.footer;
  return (
    <footer className="border-t border-line px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-1 font-mono text-xs text-muted">
        <p className="text-fg">{f.line1}</p>
        <p>{f.line2}</p>
        <p>{f.line3}</p>
      </div>
    </footer>
  );
}
