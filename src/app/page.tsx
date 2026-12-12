import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProductShowcase } from "@/components/ProductShowcase";

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <ProductShowcase />
        {/* Remaining product sections will be mounted here */}
      </main>
    </div>
  );
}
