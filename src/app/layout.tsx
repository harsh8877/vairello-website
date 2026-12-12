import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import {
  BRAND_COLORS,
  BRAND_NAME,
  IMAGE_PATHS,
  PRODUCT_NAME,
  SITE_URL,
  SLOGAN,
} from "@/lib/constants";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const PAGE_TITLE =
  "Vairello - Multi Purpose Stain Removal Cleaning Spray 200ml";
const PAGE_DESCRIPTION = `${PRODUCT_NAME}. ${SLOGAN} Ideal for bathroom tiles, wash basins, toilets, bathtubs, taps, kitchen platforms, and glass.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Vairello",
    "Multi Purpose Stain Removal Cleaning Spray",
    "200ml cleaning spray",
    "bathroom tile cleaner",
    "wash basin cleaner",
    "tap stain remover",
    "kitchen platform cleaner",
    "household stain removal spray",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: IMAGE_PATHS.bottles,
        width: 1200,
        height: 1200,
        alt: PRODUCT_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [IMAGE_PATHS.bottles],
  },
};

export const viewport: Viewport = {
  themeColor: BRAND_COLORS.brand700,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-brand-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-brand-700 focus:px-5 focus:py-2.5 focus:font-heading focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
        >
          Skip to content
        </a>
        <Preloader />
        <CustomCursor />
        <div aria-hidden="true" className="noise-overlay" />
        <SmoothScroll>
          <ScrollProgress />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
