"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { Section, Sparkle } from "@/components/ui";
import { PRODUCT_STATS, type StatItem } from "@/lib/constants";

function formatStatNumber(value: number, decimals: number): string {
  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
}

interface StatCardProps {
  stat: StatItem;
  index: number;
  reducedMotion: boolean;
}

function StatCounterCard({ stat, index, reducedMotion }: StatCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.35 });
  const count = useMotionValue(0);

  const [displayNumber, setDisplayNumber] = useState(() =>
    reducedMotion ? formatStatNumber(stat.value, stat.decimals) : formatStatNumber(0, stat.decimals)
  );

  useEffect(() => {
    if (!isInView) return;

    if (reducedMotion) {
      return;
    }

    count.set(0);
    const controls = animate(count, stat.value, {
      duration: 1.65,
      delay: index * 0.12,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayNumber(formatStatNumber(latest, stat.decimals));
      },
    });

    return () => controls.stop();
  }, [count, index, isInView, reducedMotion, stat.decimals, stat.value]);

  const renderedNumber = reducedMotion
    ? formatStatNumber(stat.value, stat.decimals)
    : displayNumber;

  return (
    <motion.div
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }
      }
      className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-brand-200/75 bg-white/80 px-6 py-9 text-center shadow-[0_18px_48px_-16px_rgba(15,67,128,0.12)] backdrop-blur-xl sm:py-11"
    >
      <Sparkle
        size={14}
        delay={index * 0.45}
        className="absolute top-5 right-5 text-brand-500/65"
      />

      <p className="font-heading text-4xl font-extrabold tracking-tight text-brand-900 tabular-nums sm:text-5xl lg:text-[3.25rem]">
        <span>{renderedNumber}</span>
        {stat.suffix && (
          <span className="bg-linear-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
            {stat.suffix}
          </span>
        )}
      </p>

      <p className="mt-2.5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-700/80 sm:text-xs">
        {stat.label}
      </p>
    </motion.div>
  );
}

/**
 * Scroll-triggered animated product statistics strip powered by
 * Motion's useInView + animate().
 */
export function Stats() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section id="stats" padding="sm">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
        {PRODUCT_STATS.map((stat, index) => (
          <StatCounterCard
            key={stat.id}
            stat={stat}
            index={index}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        ))}
      </div>
    </Section>
  );
}
