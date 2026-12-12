"use client";

import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { Sparkle } from "@/components/ui";

const MARQUEE_ITEMS = [
  "Stain Removal",
  "Multi Purpose",
  "Tiles",
  "Basin",
  "Toilet",
  "Bathtub",
  "Taps",
  "Pure Quality",
  "Powerful Results",
] as const;

const BASE_SPEED_PERCENT_PER_SECOND = 2.6;

function MarqueeHalf({ copyPrefix }: { copyPrefix: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {[0, 1].map((repeatIndex) => (
        <div
          key={`${copyPrefix}-${repeatIndex}`}
          className="flex shrink-0 items-center"
        >
          {MARQUEE_ITEMS.map((item, itemIndex) => (
            <div
              key={`${copyPrefix}-${repeatIndex}-${item}-${itemIndex}`}
              className="flex shrink-0 items-center"
            >
              <span className="px-5 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white sm:px-7 sm:text-sm">
                {item}
              </span>
              <Sparkle
                size={13}
                duration={3.6}
                delay={(itemIndex % 4) * 0.45}
                className="text-brand-200"
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Seamless infinite horizontal marquee strip positioned below the hero.
 * Pauses on hover and accelerates slightly with scroll velocity via Motion's useVelocity.
 */
export function Marquee() {
  const shouldReduceMotion = useReducedMotion();
  const isHoveredRef = useRef(false);

  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (value) => `${value}%`);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 320,
  });
  const velocityMultiplier = useTransform(
    smoothVelocity,
    [-2400, 0, 2400],
    [1.75, 0, 1.75]
  );

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || isHoveredRef.current) return;

    const clampedDeltaSeconds = Math.min(delta, 50) / 1000;
    const boost = velocityMultiplier.get();
    let nextX =
      baseX.get() -
      BASE_SPEED_PERCENT_PER_SECOND * (1 + boost) * clampedDeltaSeconds;

    if (nextX <= -50) {
      nextX += 50;
    }

    baseX.set(nextX);
  });

  return (
    <section
      aria-label="Product highlights"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative w-full overflow-hidden border-y border-brand-500/30 bg-brand-700 py-3.5 text-white select-none sm:py-4"
    >
      <p className="sr-only">{MARQUEE_ITEMS.join(", ")}</p>

      {shouldReduceMotion ? (
        <div
          aria-hidden="true"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-y-2 px-4"
        >
          {MARQUEE_ITEMS.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center">
              <span className="px-4 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white sm:text-sm">
                {item}
              </span>
              {index < MARQUEE_ITEMS.length - 1 && (
                <Sparkle size={12} className="text-brand-200" />
              )}
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          aria-hidden="true"
          style={{ x }}
          className="flex w-max items-center will-change-transform"
        >
          <MarqueeHalf copyPrefix="a" />
          <MarqueeHalf copyPrefix="b" />
        </motion.div>
      )}
    </section>
  );
}
