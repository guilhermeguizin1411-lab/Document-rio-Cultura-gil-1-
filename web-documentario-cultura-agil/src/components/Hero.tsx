"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { content } from "@/data/content";

/** Capítulo 1 — abertura cinematográfica. Textos vêm de content.hero. */
export function Hero() {
  const { hero, ui } = content;
  const reduce = useReducedMotion();

  return (
    <section id="cap-1" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div
        aria-hidden
        className="absolute -right-40 top-1/2 h-[720px] w-[720px] -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.55), transparent 65%)" }}
      />

      {/* Letterbox: as barras se abrem uma vez, como no início de um filme */}
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 z-20 bg-ink"
            initial={{ height: "18vh" }}
            animate={{ height: 0 }}
            transition={{ duration: 1.6, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-20 bg-ink"
            initial={{ height: "18vh" }}
            animate={{ height: 0 }}
            transition={{ duration: 1.6, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
          />
        </>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pb-24 pt-28 lg:grid-cols-12 lg:px-10">
        <motion.div
          className="lg:col-span-7"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs text-muted">{hero.meta}</p>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="text-gradient-agil mt-5 font-display text-xl font-medium sm:text-2xl lg:text-3xl">
            {hero.subtitle}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.description}</p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {hero.identification.map((item) => (
              <li key={item} className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted">
                {item}
              </li>
            ))}
          </ul>

          <a
            href={`#${hero.ctaTarget}`}
            className="bg-gradient-agil mt-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-base font-semibold text-white transition hover:brightness-110"
          >
            {hero.cta}
            <ChevronDown size={18} aria-hidden />
          </a>
          <p className="mt-6 font-mono text-xs text-muted">{hero.nonCommercial}</p>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* mix-blend-screen faz o fundo preto da logo se fundir ao fundo do site */}
          <Image
            src="/logo.png"
            alt={hero.logoAlt}
            width={1320}
            height={1306}
            priority
            className="mx-auto w-full max-w-md mix-blend-screen lg:max-w-none"
          />
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center">
        <span className="font-mono text-[11px] text-muted">{ui.scrollCue}</span>
        <motion.div
          aria-hidden
          className="mt-1 flex justify-center text-muted"
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </div>
    </section>
  );
}
