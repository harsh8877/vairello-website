"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface SparkleProps {
  size?: number;
  duration?: number;
  delay?: number;
  className?: string;
  label?: string;
}

const SPARKLE_PATH =
  "M12 0C12.95 7.05 16.95 11.05 24 12C16.95 12.95 12.95 16.95 12 24C11.05 16.95 7.05 12.95 0 12C7.05 11.05 11.05 7.05 12 0Z";

/**
 * Vairello 4-point star sparkle SVG with a gentle scale, rotate, and opacity
 * twinkle loop that respects prefers-reduced-motion.
 */
export function Sparkle({
  size = 24,
  duration = 3.2,
  delay = 0,
  className,
  label,
}: SparkleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden={label ? undefined : true}
        aria-label={label}
        role={label ? "img" : undefined}
        className={cn("inline-block shrink-0 text-brand-500", className)}
      >
        <path d={SPARKLE_PATH} fill="currentColor" opacity={0.9} />
      </svg>
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      initial={{ scale: 0.85, rotate: 0, opacity: 0.65 }}
      animate={{
        scale: [0.85, 1.15, 0.9, 1.08, 0.85],
        rotate: [0, 16, 0, -12, 0],
        opacity: [0.6, 1, 0.72, 0.96, 0.6],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={cn("inline-block shrink-0 text-brand-500", className)}
    >
      <path d={SPARKLE_PATH} fill="currentColor" />
    </motion.svg>
  );
}
