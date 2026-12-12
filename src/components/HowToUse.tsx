"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Clock,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  SprayCan,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading, Sparkle } from "@/components/ui";
import { cn } from "@/lib/utils";

interface StepSpec {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  threshold: number;
}

const STEPS: StepSpec[] = [
  {
    number: "01",
    title: "Shake the bottle well",
    description: "Give the 200ml bottle a gentle shake so the formula blends evenly.",
    icon: RefreshCw,
    threshold: 0.04,
  },
  {
    number: "02",
    title: "Spray evenly on the stained surface",
    description: "Hold upright and mist directly across tiles, basin, taps, or spots.",
    icon: SprayCan,
    threshold: 0.34,
  },
  {
    number: "03",
    title: "Wait for 1-2 minutes",
    description: "Let the cleaning spray sit briefly to help loosen stubborn marks.",
    icon: Clock,
    threshold: 0.66,
  },
  {
    number: "04",
    title: "Wipe with a clean, damp cloth",
    description: "Wipe away cleanly and enjoy a bright, streak-free finish.",
    icon: Sparkles,
    threshold: 0.94,
  },
];

interface StepNodeProps {
  stepNumber: string;
  reached: boolean;
  reducedMotion: boolean;
}

function StepNode({ stepNumber, reached, reducedMotion }: StepNodeProps) {
  return (
    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center">
      {/* Popping Sparkle when step is reached */}
      <AnimatePresence>
        {reached && !reducedMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0, y: 4, rotate: -25 }}
            animate={{ scale: [0, 1.35, 1], opacity: 1, y: -18, rotate: 12 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -top-1 -right-1 z-20"
          >
            <Sparkle size={16} duration={2.8} className="text-brand-500" />
          </motion.span>
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={
          reducedMotion
            ? undefined
            : {
                scale: reached ? [1, 1.14, 1] : 1,
              }
        }
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-full border-2 font-heading text-sm font-bold transition-colors duration-300",
          reached
            ? "border-brand-700 bg-brand-700 text-white shadow-[0_10px_26px_-6px_rgba(15,67,128,0.45)]"
            : "border-brand-200 bg-white text-brand-700 shadow-xs"
        )}
      >
        {stepNumber}
      </motion.div>
    </div>
  );
}

interface StepCardProps {
  step: StepSpec;
  index: number;
  reached: boolean;
  reducedMotion: boolean;
}

function StepCard({ step, index, reached, reducedMotion }: StepCardProps) {
  const Icon = step.icon;
  const fromLeft = index % 2 === 0;

  return (
    <motion.article
      initial={
        reducedMotion
          ? false
          : { opacity: 0, x: fromLeft ? -36 : 36, y: 12 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: 0.6,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className={cn(
        "relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border bg-white/85 p-6 shadow-[0_18px_48px_-16px_rgba(15,67,128,0.12)] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 sm:p-7",
        reached
          ? "border-brand-500/45 shadow-[0_22px_52px_-16px_rgba(15,67,128,0.18)]"
          : "border-brand-200/70"
      )}
    >
      {/* Big Faded Background Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-3 font-heading text-7xl font-extrabold leading-none tracking-tighter text-brand-200/55 select-none"
      >
        {step.number}
      </span>

      <div className="relative z-10">
        <div
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors duration-300",
            reached
              ? "border-brand-500/35 bg-brand-500 text-white"
              : "border-brand-200/80 bg-brand-50/90 text-brand-700"
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-brand-900 sm:text-xl">
          {step.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-brand-700/80">
          {step.description}
        </p>
      </div>
    </motion.article>
  );
}

function countReachedSteps(progress: number): number {
  return STEPS.reduce(
    (count, step) => (progress >= step.threshold ? count + 1 : count),
    0
  );
}

/**
 * Scroll-driven 4-step How To Use timeline.
 * Horizontal self-drawing SVG timeline on desktop; vertical self-drawing
 * timeline on mobile, with alternating card reveals and safety note.
 */
export function HowToUse() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const [reachedCount, setReachedCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 82%", "end 54%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const pathLength: MotionValue<number> = useTransform(
    smoothProgress,
    [0, 1],
    [0, 1]
  );

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const nextCount = countReachedSteps(latest);
    setReachedCount((prev) => (prev === nextCount ? prev : nextCount));
  });

  const isStepReached = (index: number) =>
    Boolean(shouldReduceMotion) || index < reachedCount;

  return (
    <Section id="how-to-use" padding="md" className="overflow-x-clip">
      <SectionHeading
        eyebrow="How to use"
        title="Spray. Wait. Wipe. Shine."
        align="center"
      />

      <div ref={timelineRef} className="relative mt-14 lg:mt-16">
        {/* DESKTOP: Horizontal Timeline */}
        <div className="hidden lg:block">
          {/* Top Timeline Rail + Step Nodes */}
          <div className="relative grid grid-cols-4">
            {/* Background & Self-Drawing Connecting Line across exact column centers (12.5% to 87.5%) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-[12.5%] left-[12.5%] -translate-y-1/2"
            >
              <svg
                viewBox="0 0 1000 6"
                preserveAspectRatio="none"
                className="h-1.5 w-full overflow-visible"
              >
                <line
                  x1="0"
                  y1="3"
                  x2="1000"
                  y2="3"
                  stroke="#BFDDF3"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {shouldReduceMotion ? (
                  <line
                    x1="0"
                    y1="3"
                    x2="1000"
                    y2="3"
                    stroke="#0F4380"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                ) : (
                  <motion.line
                    x1="0"
                    y1="3"
                    x2="1000"
                    y2="3"
                    stroke="url(#vairello-how-line-h)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    style={{ pathLength }}
                  />
                )}
                <defs>
                  <linearGradient
                    id="vairello-how-line-h"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#2E8FD0" />
                    <stop offset="100%" stopColor="#0F4380" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {STEPS.map((step, index) => (
              <div
                key={`desktop-node-${step.number}`}
                className="flex justify-center"
              >
                <StepNode
                  stepNumber={step.number}
                  reached={isStepReached(index)}
                  reducedMotion={Boolean(shouldReduceMotion)}
                />
              </div>
            ))}
          </div>

          {/* Step Cards */}
          <div className="mt-8 grid grid-cols-4">
            {STEPS.map((step, index) => (
              <div key={`desktop-card-${step.number}`} className="px-3">
                <StepCard
                  step={step}
                  index={index}
                  reached={isStepReached(index)}
                  reducedMotion={Boolean(shouldReduceMotion)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE / TABLET: Vertical Timeline */}
        <div className="relative flex flex-col gap-6 lg:hidden">
          {/* Vertical Connecting Line aligned with the center of the 48px (left-6) nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-6 -translate-x-1/2"
          >
            <svg
              viewBox="0 0 6 1000"
              preserveAspectRatio="none"
              className="h-full w-1.5 overflow-visible"
            >
              <line
                x1="3"
                y1="0"
                x2="3"
                y2="1000"
                stroke="#BFDDF3"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {shouldReduceMotion ? (
                <line
                  x1="3"
                  y1="0"
                  x2="3"
                  y2="1000"
                  stroke="#0F4380"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              ) : (
                <motion.line
                  x1="3"
                  y1="0"
                  x2="3"
                  y2="1000"
                  stroke="url(#vairello-how-line-v)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ pathLength }}
                />
              )}
              <defs>
                <linearGradient
                  id="vairello-how-line-v"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#2E8FD0" />
                  <stop offset="100%" stopColor="#0F4380" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {STEPS.map((step, index) => {
            const reached = isStepReached(index);
            return (
              <div
                key={`mobile-step-${step.number}`}
                className="relative flex items-start gap-4 sm:gap-6"
              >
                <StepNode
                  stepNumber={step.number}
                  reached={reached}
                  reducedMotion={Boolean(shouldReduceMotion)}
                />
                <div className="min-w-0 flex-1">
                  <StepCard
                    step={step}
                    index={index}
                    reached={reached}
                    reducedMotion={Boolean(shouldReduceMotion)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safety Note */}
      <div className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center text-xs leading-relaxed text-brand-700/85 sm:mt-12 sm:text-sm">
        <ShieldAlert
          className="h-4 w-4 shrink-0 text-brand-500"
          aria-hidden="true"
        />
        <p>
          Keep out of reach of children. Test on a small hidden area first. Read
          the label before use.
        </p>
      </div>
    </Section>
  );
}
