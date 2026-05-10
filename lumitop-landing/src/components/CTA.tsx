"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

export function CTA() {
  return (
    <section
      id="shop"
      className="relative overflow-hidden px-6 md:px-10 py-28 md:py-44"
    >
      {/* Subtle backdrop glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,185,122,0.18),transparent_60%)] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto rounded-[32px] border hairline overflow-hidden bg-gradient-to-b from-[var(--surface-2)] to-[#0c0a07]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Lamp */}
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[600px]">
            <HeroScene
              variant="white"
              glow={1.2}
              rotationSpeed={0.22}
              scale={0.85}
              environmentPreset="warehouse"
            />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0c0a07] to-transparent pointer-events-none hidden lg:block" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c0a07] to-transparent pointer-events-none lg:hidden" />
          </div>

          {/* Copy */}
          <div className="px-7 md:px-12 py-12 md:py-16 flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-[var(--brass)]"
            >
              <span className="w-6 h-px bg-[var(--brass)]" />
              Ready to ship
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display mt-5 text-[clamp(38px,5.6vw,72px)] font-semibold tracking-[-0.04em] text-balance"
            >
              Light the room
              <br />
              <span className="brass-gradient italic">tonight</span>.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-5 text-[var(--muted)] max-w-[44ch] leading-relaxed"
            >
              Free shipping over $200. 30-day returns. Volume pricing for
              hospitality buyers — drop us a line for trade rates.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="https://lumitop.shop"
                className="group inline-flex items-center gap-2 px-7 h-13 py-4 rounded-full bg-[var(--brass)] text-[#0a0908] text-sm font-medium hover:bg-[var(--brass-light)] transition-colors"
              >
                Shop the Collection
                <span className="inline-block transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="#trade"
                className="inline-flex items-center px-6 h-13 py-4 rounded-full border hairline text-sm hover:bg-white/5 transition-colors"
              >
                Trade Inquiries
              </a>
            </motion.div>

            <div className="mt-10 pt-8 border-t hairline grid grid-cols-3 gap-6">
              {[
                ["Free shipping", "Orders $200+"],
                ["2-year warranty", "No questions"],
                ["Trade rates", "10+ units"],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="text-[11px] tracking-[0.18em] uppercase text-[var(--brass)]">
                    {k}
                  </div>
                  <div className="mt-1 text-sm text-[var(--muted)]">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
