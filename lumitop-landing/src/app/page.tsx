import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Features } from "@/components/Features";
import { Variants } from "@/components/Variants";
import { UseCases } from "@/components/UseCases";
import { Specs } from "@/components/Specs";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full">
      <Navbar />
      <Hero />
      <Marquee />
      <Features />
      <Variants />
      <UseCases />
      <Specs />
      <CTA />
      <Footer />
    </main>
  );
}
