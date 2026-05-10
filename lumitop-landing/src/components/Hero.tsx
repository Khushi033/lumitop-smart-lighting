"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full h-[100svh] min-h-[720px] overflow-hidden"
    >
      {/* Radial backdrop wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(255,185,122,0.16),transparent_55%)] pointer-events-none" />

      {/* 3D canvas */}
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      {/* Top fade */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[var(--background)] to-transparent pointer-events-none z-10" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[var(--background)] to-transparent pointer-events-none z-10" />

      {/* Eyebrow + headline */}
      <div className="absolute inset-x-0 top-[18%] md:top-[15%] z-20 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] md:text-xs tracking-[0.32em] uppercase text-[var(--brass)]"
        >
          Cordless · Rechargeable · Dimmable
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-6 text-balance text-[clamp(44px,8.4vw,128px)] font-semibold tracking-[-0.045em]"
        >
          Light that
          <br />
          <span className="brass-gradient italic">moves</span> with you.
        </motion.h1>
      </div>

      {/* Sub copy + CTAs near bottom */}
      <div className="absolute inset-x-0 bottom-[14%] md:bottom-[12%] z-20 flex flex-col items-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[44ch] text-[var(--muted)] text-[15px] md:text-base text-pretty"
        >
          Cordless LED table lamps — engineered for restaurants, designed for
          modern homes. Up to 36 hours of warm, dimmable ambience on a single
          charge.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex items-center gap-3"
        >
          <a
            href="#shop"
            className="group inline-flex items-center gap-2 px-6 h-12 rounded-full bg-[var(--brass)] text-[#0a0908] text-sm font-medium hover:bg-[var(--brass-light)] transition-colors"
          >
            Shop the Collection
            <span className="inline-block transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <a
            href="#features"
            className="inline-flex items-center px-5 h-12 rounded-full border hairline text-sm hover:bg-white/5 transition-colors"
          >
            Explore Features
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[var(--muted)]">
        <span>Scroll</span>
        <span className="relative block w-px h-10 bg-[rgba(201,163,91,0.18)] scroll-tick overflow-hidden" />
      </div>
    </section>
  );
}
