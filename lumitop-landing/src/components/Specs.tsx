"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const SPECS = [
  ["Dimensions", "Ø 110 mm × 230 mm height"],
  ["Weight", "640 g"],
  ["Body", "CNC-machined aluminum, anodized"],
  ["Diffuser", "Frosted PMMA, optical-grade"],
  ["LED", "3W, 96 CRI, 2700K · 3000K · 4000K"],
  ["Output", "Stepless 0.5% – 100%"],
  ["Battery", "5000 mAh Li-ion, USB-C 5V/2A"],
  ["Runtime", "Up to 36 hr (low) · 7 hr (max)"],
  ["Charge time", "3 hr full charge"],
  ["IP rating", "IP54 splash + dust resistant"],
  ["Controls", "Capacitive top-touch · 3-stage"],
  ["Warranty", "2 years, no-questions"],
];

export function Specs() {
  return (
    <section
      id="specs"
      className="relative bg-[var(--surface)] border-y hairline"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-28 md:py-40 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Technical"
            title={
              <>
                The numbers,
                <br />
                <span className="text-[var(--muted)]">unsurprising.</span>
              </>
            }
            description="What it is, what it does, what it weighs. Nothing exotic — just chosen carefully."
          />
        </div>

        <div className="lg:col-span-7">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t hairline">
            {SPECS.map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: (i % 6) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-baseline justify-between gap-6 py-5 border-b hairline"
              >
                <dt className="text-xs tracking-[0.22em] uppercase text-[var(--muted)]">
                  {k}
                </dt>
                <dd className="text-sm md:text-base text-foreground text-right text-balance">
                  {v}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
