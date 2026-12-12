"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { PRODUCT_NAME, PRODUCT_VOLUME } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "surfaces",
    question: "What surfaces can I use it on?",
    answer: `${PRODUCT_NAME} is designed for everyday household surfaces including bathroom tiles, wash basins, toilet exteriors, bathtubs, taps, kitchen platforms, and glass.`,
  },
  {
    id: "how-to-use",
    question: "How do I use it?",
    answer:
      "Shake the bottle well, spray evenly onto the stained area, wait 1-2 minutes for tough marks, and wipe cleanly with a damp cloth.",
  },
  {
    id: "safety-surfaces",
    question: "Is it safe for all surfaces?",
    answer:
      "It is made for common ceramic, porcelain, chrome, glass, and sealed countertop surfaces. For delicate, painted, or specialty finishes, always test on a small hidden area first before full application.",
  },
  {
    id: "where-to-buy",
    question: "Where can I buy it?",
    answer:
      "You can order Vairello directly online through Flipkart and Meesho using the purchase links on this page, or message us on WhatsApp for order assistance.",
  },
  {
    id: "pack-size",
    question: "What is the pack size?",
    answer: `Each bottle comes in a handy ${PRODUCT_VOLUME} pack with an easy-grip trigger sprayer, making it convenient to carry, store, and use around the home.`,
  },
  {
    id: "storage",
    question: "How do I store it?",
    answer:
      "Store upright in a cool, dry place away from direct heat or sunlight. Keep the nozzle closed when not in use and always keep out of reach of children.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

/**
 * Accessible single-open FAQ accordion with Motion auto-height transitions,
 * rotating plus-to-cross indicator, active left blue accent, and JSON-LD schema.
 */
export function FAQ() {
  const shouldReduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Section id="faq" size="narrow" padding="md">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA).replace(/</g, "\\u003c"),
        }}
      />

      <SectionHeading
        eyebrow="FAQ"
        title="Questions? Answered."
        align="center"
      />

      <div className="mt-12 flex flex-col gap-3.5 lg:mt-14">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          const buttonId = `faq-trigger-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div
              key={item.id}
              className={cn(
                "relative overflow-hidden rounded-3xl border transition-[background-color,border-color,box-shadow] duration-300",
                isOpen
                  ? "border-brand-500/45 bg-brand-50/75 shadow-[0_18px_48px_-16px_rgba(15,67,128,0.14)] backdrop-blur-xl"
                  : "border-brand-200/70 bg-white/80 shadow-[0_10px_30px_-16px_rgba(15,67,128,0.1)] backdrop-blur-xl hover:border-brand-200 hover:bg-white/95"
              )}
            >
              {/* Active Left Blue Border Indicator */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  scaleY: isOpen ? 1 : 0,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                }
                className="pointer-events-none absolute inset-y-0 left-0 w-1 origin-top bg-linear-to-b from-brand-500 to-brand-700"
              />

              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500 sm:px-7 sm:py-6"
              >
                <span
                  className={cn(
                    "font-heading text-base font-bold tracking-tight transition-colors duration-200 sm:text-lg",
                    isOpen ? "text-brand-900" : "text-brand-900/90"
                  )}
                >
                  {item.question}
                </span>

                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                  }
                  className={cn(
                    "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                    isOpen
                      ? "border-brand-500 bg-brand-700 text-white"
                      : "border-brand-200 bg-brand-50/90 text-brand-700"
                  )}
                >
                  <Plus className="h-4 w-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.22, ease: "easeOut" },
                          }
                    }
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-brand-700/85 sm:px-7 sm:pb-7 sm:text-base">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
