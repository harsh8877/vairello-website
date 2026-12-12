"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Lenis from "lenis";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui";
import { BRAND_NAME, IMAGE_PATHS, TAGLINE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  sectionId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Benefits", sectionId: "benefits" },
  { label: "Where to use", sectionId: "where-to-use" },
  { label: "How to use", sectionId: "how-to-use" },
  { label: "Reviews", sectionId: "reviews" },
  { label: "FAQ", sectionId: "faq" },
];

const SCROLL_GLASS_THRESHOLD = 40;
const SCROLL_HIDE_THRESHOLD = 96;

/**
 * Fixed top navigation bar for Vairello.
 * Transparent at rest, transitions to frosted glass past 40px scroll,
 * hides on scroll down / reveals on scroll up, and includes a full-screen
 * staggered mobile menu powered by Motion.
 */
export function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    setIsScrolled(latest > SCROLL_GLASS_THRESHOLD);

    if (mobileMenuOpen) {
      setIsHidden(false);
      return;
    }

    if (latest <= SCROLL_HIDE_THRESHOLD) {
      setIsHidden(false);
      return;
    }

    if (latest > previous && latest - previous > 4) {
      setIsHidden(true);
    } else if (latest < previous && previous - latest > 2) {
      setIsHidden(false);
    }
  });

  useEffect(() => {
    const lenis = Lenis.get(document.documentElement);

    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      lenis?.start();
      return;
    }

    document.body.style.overflow = "hidden";
    lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = useCallback(
    (sectionId: string, fallbackId?: string) => {
      const lenis = Lenis.get(document.documentElement);
      const target =
        document.getElementById(sectionId) ??
        (fallbackId ? document.getElementById(fallbackId) : null);

      if (target) {
        if (lenis) {
          lenis.start();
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
        return;
      }

      if (sectionId === "top") {
        if (lenis) {
          lenis.start();
          lenis.scrollTo(0, {
            duration: 1.15,
            immediate: Boolean(shouldReduceMotion),
          });
        } else {
          window.scrollTo({
            top: 0,
            behavior: shouldReduceMotion ? "auto" : "smooth",
          });
        }
      }
    },
    [shouldReduceMotion],
  );

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    // Allow menu exit frame to settle before scrolling on mobile
    if (mobileMenuOpen) {
      window.setTimeout(() => scrollToSection(sectionId), 120);
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleBuyNowClick = () => {
    setMobileMenuOpen(false);
    if (mobileMenuOpen) {
      window.setTimeout(() => scrollToSection("buy", "hero-cta"), 120);
    } else {
      scrollToSection("buy", "hero-cta");
    }
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          y: isHidden && !mobileMenuOpen ? "-100%" : "0%",
        }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
        }
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300",
          isScrolled
            ? "border-b border-brand-200/70 bg-white/75 shadow-[0_12px_36px_-14px_rgba(15,67,128,0.14)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12"
        >
          {/* Left: Brand Logo */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, "top")}
            aria-label={`${BRAND_NAME} — Back to top`}
            className="relative z-10 inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-lg"
          >
            <Image
              src={IMAGE_PATHS.logo}
              alt={BRAND_NAME}
              width={140}
              height={40}
              preload
              fetchPriority="high"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </a>

          {/* Center: Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.sectionId}>
                <a
                  href={`#${item.sectionId}`}
                  onClick={(e) => handleLinkClick(e, item.sectionId)}
                  className="group relative inline-flex items-center px-3.5 py-2 text-sm font-medium text-brand-900/80 transition-colors duration-200 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-full"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3.5 bottom-1.5 h-px origin-left scale-x-0 bg-brand-500 transition-transform duration-200 ease-out group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Desktop CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button
                variant="primary"
                size="sm"
                data-cursor="buy"
                onClick={handleBuyNowClick}
                className="px-6 py-2.5"
              >
                Buy Now
              </Button>
            </div>

            <motion.button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={cn(
                "relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200 lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                isScrolled || mobileMenuOpen
                  ? "border-brand-200/80 bg-white/85 text-brand-900 shadow-sm backdrop-blur-md"
                  : "border-brand-200/60 bg-white/60 text-brand-900 backdrop-blur-md hover:bg-white/85",
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={
                      shouldReduceMotion ? false : { rotate: -90, opacity: 0 }
                    }
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { rotate: 90, opacity: 0 }
                    }
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={
                      shouldReduceMotion ? false : { rotate: 90, opacity: 0 }
                    }
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { rotate: -90, opacity: 0 }
                    }
                    transition={{ duration: 0.2 }}
                    className="inline-flex"
                  >
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-linear-to-b from-white/95 via-brand-50/95 to-brand-200/50 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            {/* Subtle Ambient Orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl"
            />

            <ul className="relative z-10 flex flex-col gap-2">
              {NAV_ITEMS.map((item, index) => (
                <motion.li
                  key={item.sectionId}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.42,
                          delay: 0.06 + index * 0.055,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                >
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(e) => handleLinkClick(e, item.sectionId)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-heading text-2xl font-bold tracking-tight text-brand-900 transition-colors hover:bg-white/75 hover:text-brand-700"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
                      0{index + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.42,
                      delay: 0.06 + NAV_ITEMS.length * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="relative z-10 mt-8 flex flex-col gap-4 border-t border-brand-200/70 pt-6"
            >
              <Button
                variant="primary"
                size="lg"
                data-cursor="buy"
                onClick={handleBuyNowClick}
                className="w-full"
              >
                Buy Now
              </Button>
              <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-brand-700/70">
                {BRAND_NAME} · {TAGLINE}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
