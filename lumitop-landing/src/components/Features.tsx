"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const FEATURES = [
  {
    n: "01",
    title: "36-hour battery",
    body: "USB-C fast charging. A full charge powers a full weekend service — no cords, no hubs, no compromise.",
  },
  {
    n: "02",
    title: "Three warm tones",
    body: "Switch between 2700K, 3000K and 4000K to match the mood — from candlelit dinner to gallery clean.",
  },
  {
    n: "03",
    title: "Stepless dimming",
    body: "Touch the top to adjust. Glide from a faint ember to full ambient — every level looks deliberate.",
  },
  {
    n: "04",
    title: "IP54 splash-proof",
    body: "Machined aluminum body resists spills, splashes and salt air. Built for terraces and pool decks alike.",
  },
  {
    n: "05",
    title: "Memory mode",
    body: "Lamps remember your last brightness and color. Switch them on, the room recalls itself.",
  },
  {
    n: "06",
    title: "Stack & charge",
    body: "Optional charging tray powers up to 6 lamps overnight. Designed for staff to grab and go.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative px-6 md:px-10 py-28 md:py-40 max-w-[1400px] mx-auto"
    >
      <SectionHeader
        eyebrow="Engineered for hospitality"
        title={
          <>
            Quiet engineering.
            <br />
            <span className="text-[var(--muted)]">Loud presence.</span>
          </>
        }
        description="Every Lumitop is built for the long shift — daily charge cycles, daily wipe-downs, daily relighting. We obsess over the details so the lamp disappears into the room."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-16 md:mt-24 border-t hairline">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: (i % 3) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative border-b border-r-0 md:border-r hairline last:border-r-0 px-0 md:px-8 py-10 md:py-12"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-xs text-[var(--brass)]">
                {f.n}
              </span>
              <h3 className="text-xl md:text-2xl font-medium tracking-tight">
                {f.title}
              </h3>
            </div>
            <p className="mt-5 text-[var(--muted)] text-[15px] md:text-base leading-relaxed text-pretty max-w-[40ch]">
              {f.body}
            </p>
            <span className="absolute left-0 bottom-0 h-px w-0 bg-[var(--brass)] group-hover:w-full transition-all duration-700" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
