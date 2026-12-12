import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import {
  BRAND_NAME,
  FLIPKART_LINK,
  IMAGE_PATHS,
  PRODUCT_NAME,
  SITE_URL,
  SLOGAN,
} from "@/lib/constants";

const ProductShowcase = dynamic(() =>
  import("@/components/ProductShowcase").then((mod) => mod.ProductShowcase)
);
const Benefits = dynamic(() =>
  import("@/components/Benefits").then((mod) => mod.Benefits)
);
const UseCases = dynamic(() =>
  import("@/components/UseCases").then((mod) => mod.UseCases)
);
const BeforeAfter = dynamic(() =>
  import("@/components/BeforeAfter").then((mod) => mod.BeforeAfter)
);
const WipeToClean = dynamic(() =>
  import("@/components/WipeToClean").then((mod) => mod.WipeToClean)
);
const HowToUse = dynamic(() =>
  import("@/components/HowToUse").then((mod) => mod.HowToUse)
);
const Stats = dynamic(() =>
  import("@/components/Stats").then((mod) => mod.Stats)
);
const Reviews = dynamic(() =>
  import("@/components/Reviews").then((mod) => mod.Reviews)
);
const FAQ = dynamic(() => import("@/components/FAQ").then((mod) => mod.FAQ));
const BuySection = dynamic(() =>
  import("@/components/BuySection").then((mod) => mod.BuySection)
);
const Footer = dynamic(() =>
  import("@/components/Footer").then((mod) => mod.Footer)
);
const FloatingButtons = dynamic(() =>
  import("@/components/FloatingButtons").then((mod) => mod.FloatingButtons)
);

const PRODUCT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: PRODUCT_NAME,
  brand: {
    "@type": "Brand",
    name: BRAND_NAME,
  },
  description: `${PRODUCT_NAME}. ${SLOGAN} Multi purpose stain removal cleaning spray for bathroom tiles, basin, toilet, bathtub, taps, kitchen platform, and glass.`,
  image: `${SITE_URL.replace(/\/+$/, "")}${IMAGE_PATHS.bottles}`,
  offers: {
    "@type": "Offer",
    url: FLIPKART_LINK,
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
};

export default function Home() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PRODUCT_SCHEMA).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Marquee />
        <ProductShowcase />
        <Benefits />
        <UseCases />
        <BeforeAfter />
        <WipeToClean />
        <HowToUse />
        <Stats />
        <Reviews />
        <FAQ />
        <BuySection />
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
