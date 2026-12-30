import { content, type Block, type Chapter } from "@/data/content";
import { DocumentaryImage } from "./DocumentaryImage";
import { Interviews } from "./Interviews";
import { Reveal } from "./Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

function Blocks({ block }: { block: Block }) {
  const { ui } = content;

  switch (block.type) {
    case "heading":
      return <h3 className="font-display text-2xl font-semibold">{block.text}</h3>;

    case "paragraph":
      return <p className="max-w-[68ch] text-lg leading-relaxed text-fg/90">{block.text}</p>;

    case "quote":
      return (
        <blockquote className="max-w-[68ch] border-l-2 border-agil pl-6">
          <p className="font-display text-2xl leading-snug">{block.text}</p>
          <footer className="mt-3 font-mono text-xs text-muted">
            {block.author}
            {block.source ? `, ${block.source}` : ""}
          </footer>
        </blockquote>
      );

    case "list":
      return (
        <div>
          {block.title && <h3 className="mb-4 font-display text-xl font-semibold">{block.title}</h3>}
          <ul className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            {block.items.map((item) => (
              <li key={item.title} className="bg-surface p-5">
                <p className="font-display text-base font-semibold">{item.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      );

    case "values":
      return (
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {block.items.map((v) => (
              <li key={v.valued} className="flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="font-display text-2xl font-semibold sm:text-3xl">{v.valued}</span>
                <span className="text-muted">
                  <span className="font-mono text-xs">{ui.valuesConnector}</span> {v.over}
                </span>
              </li>
            ))}
          </ul>
          {block.footnote && <p className="mt-4 max-w-[68ch] text-sm text-muted">{block.footnote}</p>}
        </div>
      );

    case "image":
      return <DocumentaryImage mediaKey={block.mediaKey} />;

    case "pending":
      return (
        <div className="rounded-md border border-dashed border-line p-5">
          <p className="font-mono text-xs text-muted">{block.label}</p>
          <p className="mt-1.5 max-w-[68ch] text-[15px] text-muted">{block.text}</p>
        </div>
      );

    case "interviews":
      return <Interviews />;

    case "references":
      return (
        <ul className="space-y-4">
          {content.references.map((r) => (
            <li key={r.abnt} className="max-w-[72ch] text-[15px] leading-relaxed text-fg/90">
              {r.abnt} {ui.references.accessWord}: {r.accessDate || ui.references.accessPending}.
            </li>
          ))}
        </ul>
      );

    case "credits": {
      const c = content.credits;
      const l = ui.credits;
      return (
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs text-muted">{l.teamTitle}</p>
            <ul className="mt-3 space-y-1.5">
              {c.team.map((n) => (
                <li key={n} className="font-display text-lg">
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <dl className="space-y-4 text-[15px]">
            {[
              [l.courseLabel, c.course],
              [l.professorLabel, c.professor],
              [l.institutionLabel, c.institution],
              [l.groupLabel, c.group],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-xs text-muted">{label}</dt>
                <dd className="mt-0.5">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    }
    default:
      return null;
  }
}

/** Capítulos 2 a 9: cabeçalho + blocos definidos em content.ts. */
export function ChapterSection({ chapter }: { chapter: Chapter }) {
  const { ui } = content;
  return (
    <section id={chapter.id} className="border-t border-line px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-fg">
              {ui.chapterWord} {pad(chapter.number)}
            </span>
            <span className="rounded-full border border-line px-2.5 py-0.5">{ui.statusLabels[chapter.status]}</span>
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{chapter.title}</h2>
          <p className="mt-5 max-w-[60ch] text-xl leading-relaxed text-muted">{chapter.intro}</p>
        </Reveal>

        <div className="mt-14 flex flex-col gap-10">
          {chapter.blocks.map((block, i) => (
            <Reveal key={i}>
              <Blocks block={block} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
