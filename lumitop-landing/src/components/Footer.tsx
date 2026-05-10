"use client";

export function Footer() {
  return (
    <footer className="relative border-t hairline bg-[var(--background)]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="relative inline-block w-2.5 h-2.5 rounded-full bg-[var(--brass)] shadow-[0_0_12px_var(--glow)]" />
              <span className="font-display text-2xl tracking-tight font-semibold">
                Lumitop
              </span>
            </a>
            <p className="mt-5 text-[var(--muted)] text-sm leading-relaxed max-w-[40ch]">
              Cordless rechargeable LED lamps. Designed quietly, finished
              honestly, built to outlast the rooms they light.
            </p>
            <p className="mt-8 font-display text-[clamp(46px,8vw,110px)] font-semibold tracking-[-0.05em] leading-[0.92] text-[var(--surface-2)]">
              lumitop.shop
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[var(--brass)] mb-5">
              Shop
            </div>
            <ul className="flex flex-col gap-3 text-sm text-[var(--muted)]">
              <li>
                <a href="#collection" className="hover:text-foreground">
                  Collection
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-foreground">
                  Bundles
                </a>
              </li>
              <li>
                <a href="#trade" className="hover:text-foreground">
                  Trade Program
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Gift Cards
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[var(--brass)] mb-5">
              Support
            </div>
            <ul className="flex flex-col gap-3 text-sm text-[var(--muted)]">
              <li>
                <a href="#" className="hover:text-foreground">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Warranty
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] tracking-[0.22em] uppercase text-[var(--brass)] mb-5">
              Newsletter
            </div>
            <p className="text-sm text-[var(--muted)] mb-4 leading-relaxed">
              Drops, restocks, and trade rates — once a month, never more.
            </p>
            <form
              className="flex items-center border hairline rounded-full overflow-hidden focus-within:border-[var(--brass)]"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="you@studio.com"
                className="flex-1 bg-transparent px-5 h-11 text-sm placeholder:text-[var(--muted)] outline-none"
              />
              <button
                type="submit"
                className="px-5 h-11 text-xs tracking-[0.2em] uppercase bg-[var(--brass)] text-[#0a0908] hover:bg-[var(--brass-light)] transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t hairline flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-[var(--muted)]">
          <span>© {new Date().getFullYear()} Lumitop. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
            <a href="#" className="hover:text-foreground">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
