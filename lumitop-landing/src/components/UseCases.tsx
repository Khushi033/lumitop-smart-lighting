"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const CASES = [
  {
    label: "Fine Dining",
    title: "Tableside, every table.",
    body: "No cords trailing across linens. No fixtures cluttering the ceiling. Just one warm pool of light per cover — exactly where it belongs.",
    stat: "1 per cover",
    statLabel: "Recommended density",
    accent: "from-[#3a2a14] to-[#0a0908]",
  },
  {
    label: "Hotels & Hospitality",
    title: "Move with the room.",
    body: "Dinner on the terrace, drinks in the lounge, a nightcap on the balcony. One lamp goes everywhere a guest does.",
    stat: "36 hr",
    statLabel: "Battery life per charge",
    accent: "from-[#1a1612] to-[#0a0908]",
  },
  {
    label: "Modern Homes",
    title: "Set the room without rewiring it.",
    body: "Renters love it, designers respect it. Soft-touch finishes, weighted bases, considered proportions — the lamp earns its place on the table.",
    stat: "0",
    statLabel: "Cords. Outlets. Compromises.",
    accent: "from-[#241c10] to-[#0a0908]",
  },
];

export function UseCases() {
  return (
    <section
      id="use-cases"
      className="relative px-6 md:px-10 py-28 md:py-40 max-w-[1400px] mx-auto"
    >
      <SectionHeader
        eyebrow="Where it lives"
        title={
          <>
            Built for service.
            <br />
            <span className="text-[var(--muted)]">Welcomed at home.</span>
          </>
        }
      />

      <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {CASES.map((c, i) => (
          <motion.article
            key={c.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.8,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group relative overflow-hidden rounded-3xl border hairline aspect-[3/4] md:aspect-[4/5] p-7 md:p-8 flex flex-col justify-between bg-gradient-to-b ${c.accent}`}
          >
            {/* Glowing dot artifact = lamp */}
            <div className="absolute right-[-30%] top-[35%] w-[120%] aspect-square pointer-events-none opacity-90">
              <div className="absolute inset-[40%] rounded-full bg-[var(--glow)] blur-[60px] opacity-50 pulse-glow" />
              <div className="absolute inset-[44%] rounded-full bg-[var(--brass-light)] blur-[12px] opacity-90" />
              <div className="absolute inset-[47%] rounded-full bg-white opacity-95" />
            </div>

            <div className="relative flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[var(--brass)]">
              <span className="w-5 h-px bg-[var(--brass)]" />
              {c.label}
            </div>

            <div className="relative">
              <h3 className="font-display text-3xl md:text-[34px] font-semibold tracking-[-0.03em] text-balance">
                {c.title}
              </h3>
              <p className="mt-4 text-[var(--muted)] text-[14px] md:text-[15px] leading-relaxed text-pretty">
                {c.body}
              </p>
              <div className="mt-7 pt-5 border-t hairline flex items-baseline gap-3">
                <span className="font-display text-2xl md:text-3xl text-[var(--brass-light)]">
                  {c.stat}
                </span>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[var(--muted)]">
                  {c.statLabel}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
