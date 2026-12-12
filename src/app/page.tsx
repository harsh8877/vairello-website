<<<<<<< HEAD
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        {/* Remaining product sections will be mounted here */}
      </main>
    </div>
=======
import { BRAND_NAME, PRODUCT_NAME, SLOGAN, TAGLINE } from "@/lib/constants";
import { Button, Section, SectionHeading, Sparkle } from "@/components/ui";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      {/* Sections will be mounted here as each section component is built */}
      <Section size="narrow" className="text-center">
        <div className="glass relative rounded-3xl px-8 py-14 sm:px-14 sm:py-16">
          <div className="mb-5 flex items-center justify-center gap-2.5 text-brand-500">
            <Sparkle size={18} delay={0} />
            <span className="text-xs font-semibold uppercase tracking-[0.22em]">
              {BRAND_NAME} · {TAGLINE}
            </span>
            <Sparkle size={18} delay={0.6} />
          </div>

          <SectionHeading
            as="h1"
            title={PRODUCT_NAME}
            description={SLOGAN}
            align="center"
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="primary">Shop Now</Button>
            <Button variant="secondary">Explore Surfaces</Button>
          </div>
        </div>
      </Section>
    </main>
>>>>>>> 3d3488ed1c550d4754cd026ae5bd4c2c69eae8c7
  );
}
