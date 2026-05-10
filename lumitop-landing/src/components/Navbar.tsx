"use client";

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(10,9,8,0.72)] backdrop-blur-md border-b hairline"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-10 h-16 md:h-20">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="relative inline-block w-2.5 h-2.5 rounded-full bg-[var(--brass)] shadow-[0_0_12px_var(--glow)] pulse-glow" />
          <span className="font-display text-lg md:text-xl tracking-tight font-semibold">
            Lumitop
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-9 text-sm text-[var(--muted)]">
          <a href="#collection" className="hover:text-foreground transition-colors">Collection</a>
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#use-cases" className="hover:text-foreground transition-colors">Use Cases</a>
          <a href="#specs" className="hover:text-foreground transition-colors">Specs</a>
        </nav>

        <a
          href="#shop"
          className="group inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-medium px-4 md:px-5 h-10 rounded-full border hairline hover:bg-[var(--brass)] hover:text-[#0a0908] hover:border-[var(--brass)] transition-all"
        >
          Shop Now
          <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </div>
    </header>
  );
}
