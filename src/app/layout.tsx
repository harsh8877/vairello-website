import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { BRAND_NAME, PRODUCT_NAME, SLOGAN, TAGLINE } from "@/lib/constants";
import { SmoothScroll } from "@/components/SmoothScroll";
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

export const metadata: Metadata = {
  title: `${BRAND_NAME} — ${TAGLINE}`,
  description: `${PRODUCT_NAME}. ${SLOGAN}`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-brand-900">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
