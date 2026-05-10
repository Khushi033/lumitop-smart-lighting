"use client";

const ITEMS = [
  "Restaurants",
  "Hotels",
  "Bars",
  "Cafés",
  "Modern Homes",
  "Patios",
  "Events",
  "Weddings",
  "Yachts",
  "Studios",
];

export function Marquee() {
  const items = [...ITEMS, ...ITEMS];
  return (
    <section className="relative border-y hairline py-6 md:py-7 overflow-hidden bg-[var(--surface)]">
      <div className="marquee flex w-[200%] gap-12 whitespace-nowrap">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-12 text-sm md:text-base tracking-[0.22em] uppercase text-[var(--muted)]"
          >
            <span>{item}</span>
            <span className="text-[var(--brass)]">◆</span>
          </div>
        ))}
      </div>
    </section>
  );
}
