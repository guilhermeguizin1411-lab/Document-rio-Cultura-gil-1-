import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { media } from "@/data/media";
import { content } from "@/data/content";

const aspectClass: Record<string, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
  "21/9": "aspect-[21/9]",
};

function fileExists(src: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
  } catch {
    return false;
  }
}

/**
 * Mostra uma imagem definida em src/data/media.ts.
 * Se o arquivo ainda não existir em public/images/, mostra um quadro
 * indicando o nome exato do arquivo esperado (sem erro e sem 404).
 */
export function DocumentaryImage({ mediaKey, className = "" }: { mediaKey: string; className?: string }) {
  const item = media[mediaKey];
  const t = content.ui.imagePlaceholder;

  if (!item) {
    return (
      <div className={`rounded-md border border-dashed border-line bg-surface p-6 font-mono text-xs text-muted ${className}`}>
        {t.unknownKey}: <span className="text-fg">{mediaKey}</span>
      </div>
    );
  }

  const ratio = aspectClass[item.aspect ?? "16/9"];
  const exists = fileExists(item.src);
  const expected = `public${item.src}`;

  return (
    <figure className={className}>
      <div className={`relative w-full overflow-hidden rounded-md border border-line bg-surface ${ratio}`}>
        {exists ? (
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 800px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-dashed border-line p-4 text-center">
            <span className="font-mono text-[11px] text-muted">{t.expectedFile}</span>
            <code className="break-all rounded bg-ink px-2 py-1 font-mono text-xs text-fg">{expected}</code>
            <span className="max-w-xs text-xs text-muted">{t.hint}</span>
          </div>
        )}
      </div>
      {(item.caption || item.credit) && (
        <figcaption className="mt-2 flex flex-col gap-0.5 text-sm text-muted">
          {item.caption && <span>{item.caption}</span>}
          {item.credit && <span className="font-mono text-xs">{item.credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}
