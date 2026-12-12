"use client";

import React from "react";
import Image from "next/image";
import Lenis from "lenis";
import { motion, useReducedMotion } from "motion/react";
import { Sparkle } from "@/components/ui";
import {
  BRAND_NAME,
  FLIPKART_LINK,
  IMAGE_PATHS,
  INSTAGRAM_URL,
  MEESHO_LINK,
  SLOGAN,
  TAGLINE,
} from "@/lib/constants";

interface QuickLink {
  label: string;
  sectionId: string;
}

const QUICK_LINKS: QuickLink[] = [
  { label: "Benefits", sectionId: "benefits" },
  { label: "Where to use", sectionId: "where-to-use" },
  { label: "How to use", sectionId: "how-to-use" },
  { label: "Reviews", sectionId: "reviews" },
  { label: "FAQ", sectionId: "faq" },
  { label: "Buy Now", sectionId: "buy" },
];

const WORDMARK_LETTERS = BRAND_NAME.toUpperCase().split("");

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * Site footer featuring the Vairello logo, tagline, Lenis-powered quick links,
 * Instagram link, copyright notice, and animated rising VAIRELLO wordmark.
 */
export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    event.preventDefault();
    const lenis = Lenis.get(document.documentElement);
    if (lenis) {
      lenis.scrollTo(target, {
        offset: 0,
        duration: 1.15,
        immediate: Boolean(shouldReduceMotion),
      });
    } else {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer
      id="site-footer"
      aria-label="Site footer"
      className="relative overflow-hidden border-t border-brand-200/70 bg-white/75 pt-16 backdrop-blur-xl sm:pt-20"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:gap-8 lg:pb-16">
          {/* Left: Brand Identity */}
          <div className="flex flex-col items-start md:col-span-5">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "top")}
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <Image
                src={IMAGE_PATHS.logo}
                alt={BRAND_NAME}
                width={140}
                height={50}
                className="h-9 w-auto object-contain"
              />
            </a>

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
              <Sparkle size={11} />
              <span>{TAGLINE}</span>
            </div>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-700/80">
              {SLOGAN} Multi purpose stain removal cleaning spray for everyday
              home surfaces.
            </p>
          </div>

          {/* Center: Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.sectionId}>
                  <a
                    href={`#${link.sectionId}`}
                    onClick={(e) => handleNavClick(e, link.sectionId)}
                    className="text-sm font-medium text-brand-900/80 transition-colors hover:text-brand-500"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Shop & Social */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
              Connect &amp; Shop
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Vairello on Instagram"
                className="inline-flex w-fit items-center gap-2.5 rounded-full border border-brand-200/80 bg-brand-50/80 px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-500 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </a>

              <div className="flex items-center gap-4 pt-1 text-sm font-medium text-brand-700/80">
                <a
                  href={FLIPKART_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand-500"
                >
                  Flipkart
                </a>
                <span aria-hidden="true" className="text-brand-200">
                  &bull;
                </span>
                <a
                  href={MEESHO_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand-500"
                >
                  Meesho
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Safety Strip */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-brand-200/60 py-6 text-center text-xs text-brand-700/85 sm:flex-row sm:text-left">
          <p>&copy; 2026 {BRAND_NAME}. All rights reserved.</p>
          <p>Keep out of reach of children.</p>
        </div>
      </div>

      {/* Huge Faded VAIRELLO Wordmark Rising Letter-by-Letter on Scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto -mb-3 flex w-full max-w-7xl justify-center overflow-hidden px-3 pt-2 select-none sm:-mb-5"
      >
        <div className="flex w-full justify-between font-heading text-[15vw] font-extrabold leading-[0.86] tracking-[-0.04em] text-brand-900/5.5 sm:text-[13vw] lg:text-[9.5rem]">
          {WORDMARK_LETTERS.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="inline-block overflow-hidden py-1"
            >
              {shouldReduceMotion ? (
                <span className="inline-block">{letter}</span>
              ) : (
                <motion.span
                  initial={{ y: "110%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block will-change-transform"
                >
                  {letter}
                </motion.span>
              )}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
