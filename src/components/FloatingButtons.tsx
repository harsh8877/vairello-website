"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUp, MessageCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui";
import { getWhatsAppUrl, cn } from "@/lib/utils";

const BACK_TO_TOP_THRESHOLD = 600;
const WHATSAPP_ORDER_MESSAGE =
  "Hi, I want to order Vairello Stain Removal Spray.";

/**
 * Floating action controls:
 * - Bottom-right WhatsApp button with pulsing ring
 * - Back-to-top button appearing after 600px scroll
 * - Mobile sticky bottom "Buy Now" bar visible after hero and hidden near footer
 */
export function FloatingButtons() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const evaluateVisibility = (currentScrollY: number) => {
    setShowBackToTop(currentScrollY > BACK_TO_TOP_THRESHOLD);

    const heroEl = document.getElementById("hero");
    const footerEl = document.getElementById("site-footer");

    const pastHero = heroEl
      ? heroEl.getBoundingClientRect().bottom <= 100
      : currentScrollY > 520;

    const nearFooter = footerEl
      ? footerEl.getBoundingClientRect().top <= window.innerHeight + 80
      : false;

    setShowMobileBar(pastHero && !nearFooter);
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    evaluateVisibility(latest);
  });

  useEffect(() => {
    const syncOnResize = () => evaluateVisibility(window.scrollY);
    const frameId = window.requestAnimationFrame(syncOnResize);
    window.addEventListener("resize", syncOnResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", syncOnResize);
    };
  }, []);

  const handleBackToTop = () => {
    const lenis = Lenis.get(document.documentElement);
    if (lenis) {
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
  };

  const handleBuyNowClick = () => {
    const target = document.getElementById("buy");
    if (!target) return;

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

  const whatsAppUrl = getWhatsAppUrl(WHATSAPP_ORDER_MESSAGE);

  return (
    <>
      {/* Bottom-Right Floating Stack: Back-to-Top + WhatsApp */}
      <div
        className={cn(
          "fixed right-4 z-40 flex flex-col items-center gap-3 transition-[bottom] duration-300 sm:right-6",
          showMobileBar ? "bottom-22 md:bottom-6" : "bottom-5 sm:bottom-6"
        )}
      >
        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              aria-label="Back to top"
              onClick={handleBackToTop}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.75, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.75, y: 12 }
              }
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-200/90 bg-white/85 text-brand-700 shadow-[0_12px_28px_-10px_rgba(15,67,128,0.28)] backdrop-blur-xl transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Button with Pulsing Ring */}
        <div className="relative flex items-center justify-center">
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              animate={{
                scale: [1, 1.48, 1.48],
                opacity: [0.55, 0, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute inset-0 rounded-full bg-brand-500/45"
            />
          )}

          <motion.a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order on WhatsApp"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            className="relative inline-flex h-13 w-13 items-center justify-center rounded-full border border-white/40 bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-[0_16px_36px_-10px_rgba(15,67,128,0.5)] transition-colors hover:from-brand-700 hover:to-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </motion.a>
        </div>
      </div>

      {/* Mobile Sticky Bottom "Buy Now" Bar */}
      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-200/80 bg-white/85 px-4 py-3 shadow-[0_-12px_36px_-12px_rgba(15,67,128,0.16)] backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-md items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-heading text-sm font-bold text-brand-900">
                  Vairello 200ml Spray
                </p>
                <p className="truncate text-xs text-brand-700/75">
                  Pure Quality. Powerful Results.
                </p>
              </div>

              <Button
                variant="primary"
                size="sm"
                data-cursor="buy"
                onClick={handleBuyNowClick}
                className="shrink-0 px-5 py-2.5"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Buy Now</span>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
