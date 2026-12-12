"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type HeadingTag = "h1" | "h2" | "h3";
type HeadingAlign = "left" | "center";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: HeadingAlign;
  as?: HeadingTag;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

const ALIGN_CLASSES: Record<HeadingAlign, string> = {
  left: "items-start text-left",
  center: "items-center text-center mx-auto",
};

const WORD_CONTAINER_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
    },
  },
};

const WORD_VARIANTS = {
  hidden: { y: "105%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

/**
 * Clinical-clean section header with uppercase eyebrow and scroll-triggered
 * word-by-word heading reveal that respects prefers-reduced-motion.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = title.trim().split(/\s+/).filter(Boolean);

  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col gap-3.5",
        ALIGN_CLASSES[align],
        className
      )}
    >
      {eyebrow && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-500 sm:text-sm"
        >
          {eyebrow}
        </motion.p>
      )}

      <Heading
        className={cn(
          "font-heading text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl lg:text-5xl leading-[1.12]",
          titleClassName
        )}
      >
        <span className="sr-only">{title}</span>
        {shouldReduceMotion ? (
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex flex-wrap",
              align === "center" ? "justify-center" : "justify-start"
            )}
          >
            {words.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.26em] inline-block py-0.5 last:mr-0"
              >
                {word}
              </span>
            ))}
          </span>
        ) : (
          <motion.span
            aria-hidden="true"
            variants={WORD_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className={cn(
              "inline-flex flex-wrap",
              align === "center" ? "justify-center" : "justify-start"
            )}
          >
            {words.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.26em] inline-block overflow-hidden py-0.5 last:mr-0"
              >
                <motion.span
                  className="inline-block"
                  variants={WORD_VARIANTS}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.span>
        )}
      </Heading>

      {description && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.5,
            delay: shouldReduceMotion ? 0 : Math.min(words.length * 0.04, 0.3),
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn(
            "max-w-2xl text-base leading-relaxed text-brand-700/80 sm:text-lg",
            descriptionClassName
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
