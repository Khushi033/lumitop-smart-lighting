"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import type { LampVariant } from "./Lamp";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

const VARIANTS: {
  id: LampVariant;
  name: string;
  swatch: string;
  description: string;
  price: string;
}[] = [
  {
    id: "brass",
    name: "Antique Brass",
    swatch: "#b8924c",
    description:
      "Hand-finished, lightly aged brass. The hero of any wood-paneled dining room.",
    price: "$129",
  },
  {
    id: "gold",
    name: "Polished Gold",
    swatch: "#d4a04a",
    description:
      "Mirror-bright gold with a touch of warmth. For rooms that want to be noticed.",
    price: "$139",
  },
  {
    id: "white",
    name: "Matte White",
    swatch: "#f1ece1",
    description:
      "Quiet, architectural, ceramic-soft. Disappears into minimalist interiors.",
    price: "$119",
  },
  {
    id: "silver",
    name: "Brushed Silver",
    swatch: "#c4c4c0",
    description:
      "Cool, contemporary, low-glare. The default for modern hotel suites.",
    price: "$129",
  },
];

export function Variants() {
  const [active, setActive] = useState<LampVariant>("brass");
  const current = VARIANTS.find((v) => v.id === active)!;

  return (
    <section
      id="collection"
      className="relative px-6 md:px-10 py-28 md:py-40 max-w-[1400px] mx-auto"
    >
      <SectionHeader
        eyebrow="The Collection"
        title={
          <>
            Four finishes.
            <br />
            <span className="text-[var(--muted)]">One silhouette.</span>
          </>
        }
        description="A single, considered form — rendered in materials chosen to outlast the room they live in."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-16 md:mt-20">
        {/* 3D canvas */}
        <div className="lg:col-span-7 relative aspect-[4/5] md:aspect-[5/6] lg:aspect-[1/1] rounded-3xl overflow-hidden border hairline bg-gradient-to-b from-[var(--surface)] to-[#0c0a07]">
          <div className="absolute inset-0">
            <HeroScene
              variant={active}
              glow={1}
              rotationSpeed={0.35}
              scale={0.78}
              environmentPreset="studio"
            />
          </div>
          <div className="absolute top-4 left-4 text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--brass)]" />
            Live preview
          </div>
        </div>

        {/* Variant picker */}
        <div className="lg:col-span-5 flex flex-col gap-3 lg:gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45 }}
              className="mb-2 lg:mb-4"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-3xl md:text-4xl font-display font-semibold tracking-tight">
                  {current.name}
                </h3>
                <span className="text-[var(--brass)] text-lg font-medium">
                  {current.price}
                </span>
              </div>
              <p className="mt-3 text-[var(--muted)] max-w-[42ch] leading-relaxed">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col divide-y hairline border-y hairline">
            {VARIANTS.map((v) => (
              <button
                key={v.id}
                onClick={() => setActive(v.id)}
                className={`group flex items-center justify-between gap-6 py-5 text-left transition-colors ${
                  active === v.id ? "text-foreground" : "text-[var(--muted)]"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`relative inline-block w-7 h-7 rounded-full border transition-all ${
                      active === v.id
                        ? "border-[var(--brass)] scale-110"
                        : "border-white/20"
                    }`}
                    style={{ background: v.swatch }}
                  />
                  <span className="text-base md:text-lg font-medium tracking-tight">
                    {v.name}
                  </span>
                </div>
                <span
                  className={`text-xs tracking-[0.18em] uppercase transition-all ${
                    active === v.id
                      ? "opacity-100 text-[var(--brass)]"
                      : "opacity-0 group-hover:opacity-60"
                  }`}
                >
                  Selected
                </span>
              </button>
            ))}
          </div>

          <a
            href="#shop"
            className="mt-4 group inline-flex items-center justify-center gap-2 px-6 h-13 py-4 rounded-full bg-[var(--brass)] text-[#0a0908] text-sm font-medium hover:bg-[var(--brass-light)] transition-colors"
          >
            Add to cart — {current.price}
            <span className="inline-block transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
