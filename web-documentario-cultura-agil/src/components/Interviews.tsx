import { ExternalLink, UserRound } from "lucide-react";
import { content } from "@/data/content";
import { DocumentaryImage } from "./DocumentaryImage";
import { Reveal } from "./Reveal";

/** Capítulo 6 — cards de entrevistas. Dados vêm de content.interviews. */
export function Interviews() {
  const { interviews, ui } = content;
  const t = ui.interview;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {interviews.map((iv, i) => {
        const filled = iv.name.trim().length > 0;
        return (
          <Reveal key={iv.id} delay={i * 0.08}>
            <article className="flex h-full flex-col rounded-md border border-line bg-surface p-6">
              <p className="font-mono text-xs text-muted">{iv.slotLabel}</p>

              {filled ? (
                <>
                  <div className="mt-4 flex gap-4">
                    {iv.photoMediaKey && <DocumentaryImage mediaKey={iv.photoMediaKey} className="w-28 shrink-0" />}
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{iv.name}</h3>
                      <dl className="mt-2 space-y-0.5 text-sm text-muted">
                        {iv.role && (
                          <div>
                            <dt className="inline font-mono text-xs">{t.roleLabel}: </dt>
                            <dd className="inline">{iv.role}</dd>
                          </div>
                        )}
                        {iv.organization && (
                          <div>
                            <dt className="inline font-mono text-xs">{t.orgLabel}: </dt>
                            <dd className="inline">{iv.organization}</dd>
                          </div>
                        )}
                        {iv.date && (
                          <div>
                            <dt className="inline font-mono text-xs">{t.dateLabel}: </dt>
                            <dd className="inline">{iv.date}</dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </div>
                  {iv.intro && <p className="mt-4 text-base leading-relaxed text-muted">{iv.intro}</p>}
                  <div className="mt-6 space-y-5">
                    {iv.qa.map((item) => (
                      <div key={item.question}>
                        <p className="font-display text-base font-medium">{item.question}</p>
                        <p className={`mt-1 leading-relaxed ${item.answer ? "text-muted" : "text-muted/60 italic"}`}>
                          {item.answer || t.answerPending}
                        </p>
                      </div>
                    ))}
                  </div>
                  {iv.videoUrl && (
                    <a
                      href={iv.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm text-fg underline decoration-line underline-offset-4"
                    >
                      <ExternalLink size={14} aria-hidden /> {t.watchVideo}
                    </a>
                  )}
                  {iv.credit && <p className="mt-6 border-t border-line pt-3 font-mono text-xs text-muted">{iv.credit}</p>}
                </>
              ) : (
                <>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-line text-muted">
                      <UserRound size={20} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold">{t.emptyTitle}</h3>
                      <p className="text-sm text-muted">{t.emptyText}</p>
                    </div>
                  </div>
                  <p className="mt-6 font-mono text-xs text-muted">{t.scriptLabel}</p>
                  <ul className="mt-2 space-y-2 text-sm text-muted">
                    {iv.qa.map((item) => (
                      <li key={item.question} className="border-l border-line pl-3">
                        {item.question}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
