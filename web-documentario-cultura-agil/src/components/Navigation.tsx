"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { List, X } from "lucide-react";
import { content } from "@/data/content";

const pad = (n: number) => String(n).padStart(2, "0");

/** Barra de progresso, cabeçalho fixo, trilho lateral e índice dos 9 capítulos. */
export function Navigation() {
  const { chapters, ui, site } = content;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(chapters[0].id);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [chapters]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div
        role="progressbar"
        aria-label={ui.progressLabel}
        className="bg-gradient-agil fixed inset-x-0 top-0 z-50 h-[3px] origin-left"
        style={{ scaleX }}
      />

      <header className="fixed inset-x-0 top-[3px] z-40 border-b border-line bg-ink/80 backdrop-blur">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#cap-1" className="truncate font-display text-sm font-medium">
            {site.shortTitle}
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:text-fg"
          >
            <List size={14} aria-hidden />
            {ui.menuButton}
          </button>
        </div>
      </header>

      {/* Trilho lateral (desktop) */}
      <nav aria-label={ui.railLabel} className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
        <ul className="flex flex-col gap-3">
          {chapters.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                title={c.navTitle}
                className={`font-mono text-xs transition ${active === c.id ? "text-fg" : "text-muted/50 hover:text-muted"}`}
              >
                <span className={`mr-2 inline-block h-px w-4 align-middle ${active === c.id ? "bg-gradient-agil w-8" : "bg-muted/40"}`} />
                {pad(c.number)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-label={ui.menuTitle}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-line bg-surface p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">{ui.menuTitle}</h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={ui.menuClose}
                  className="rounded-full border border-line p-2 text-muted hover:text-fg"
                >
                  <X size={16} />
                </button>
              </div>
              <ol className="mt-8 flex flex-col overflow-y-auto">
                {chapters.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-baseline gap-4 border-b border-line py-3.5 transition hover:text-fg ${
                        active === c.id ? "text-fg" : "text-muted"
                      }`}
                    >
                      <span className="font-mono text-xs">{pad(c.number)}</span>
                      <span className="font-display text-base">{c.navTitle}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
