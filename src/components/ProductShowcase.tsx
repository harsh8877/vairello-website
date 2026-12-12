"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Sparkle } from "@/components/ui";
import { BRAND_COLORS, IMAGE_PATHS, PRODUCT_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ShowcaseFeature {
  number: string;
  title: string;
  description: string;
  side: "left" | "right";
  /** [fadeInStart, peakStart, peakEnd, fadeOutEnd] */
  range: [number, number, number, number];
  /** [segmentStart, segmentEnd] for the bottom 4-step progress bar */
  segment: [number, number];
}

const SHOWCASE_FEATURES: ShowcaseFeature[] = [
  {
    number: "01",
    title: "Multi Purpose",
    description: "one spray for many surfaces",
    side: "left",
    range: [0, 0.04, 0.21, 0.26],
    segment: [0, 0.25],
  },
  {
    number: "02",
    title: "Stain Removal",
    description: "made to tackle tough stains",
    side: "right",
    range: [0.24, 0.3, 0.46, 0.51],
    segment: [0.25, 0.5],
  },
  {
    number: "03",
    title: "Easy Spray Trigger",
    description: "simple, no-mess application",
    side: "left",
    range: [0.49, 0.55, 0.71, 0.76],
    segment: [0.5, 0.75],
  },
  {
    number: "04",
    title: "200ml Handy Size",
    description: "easy to store and carry",
    side: "right",
    range: [0.74, 0.8, 0.96, 1],
    segment: [0.75, 1],
  },
];

function getStepIndex(progress: number): number {
  if (progress < 0.25) return 0;
  if (progress < 0.5) return 1;
  if (progress < 0.75) return 2;
  return 3;
}

function PulsingDot({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 2.2, 1], opacity: [0.65, 0, 0.65] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-brand-500/45"
        />
      )}
      <span className="relative h-2.5 w-2.5 rounded-full bg-brand-500 ring-2 ring-white shadow-sm" />
    </span>
  );
}

interface DesktopCalloutProps {
  feature: ShowcaseFeature;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function DesktopCallout({
  feature,
  progress,
  reducedMotion,
}: DesktopCalloutProps) {
  const [inStart, peakStart, peakEnd, outEnd] = feature.range;
  const isFirst = feature.number === "01";
  const isLast = feature.number === "04";

  const opacity = useTransform(
    progress,
    [inStart, peakStart, peakEnd, outEnd],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]
  );

  const y = useTransform(
    progress,
    [inStart, peakStart, peakEnd, outEnd],
    [isFirst ? 0 : 28, 0, 0, isLast ? 0 : -24]
  );

  const lineScale = useTransform(
    progress,
    [inStart, peakStart, peakEnd, outEnd],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]
  );

  const isLeft = feature.side === "left";

  return (
    <motion.div
      style={{ opacity, y }}
      className={cn(
        "pointer-events-none absolute inset-y-0 hidden items-center will-change-transform lg:flex",
        isLeft ? "left-0 right-[58%] justify-end" : "left-[58%] right-0 justify-start"
      )}
    >
      <div
        className={cn(
          "flex w-full max-w-md items-center",
          isLeft ? "flex-row justify-end" : "flex-row-reverse justify-end"
        )}
      >
        {/* Callout Card */}
        <div className="w-full max-w-75 rounded-3xl border border-white/80 bg-white/75 p-6 shadow-[0_18px_48px_-16px_rgba(15,67,128,0.14)] backdrop-blur-xl">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-500">
              Feature {feature.number}
            </span>
            <Sparkle size={12} duration={3.4} />
          </div>
          <h3 className="font-heading text-xl font-bold tracking-tight text-brand-900">
            {feature.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-brand-700/80">
            {feature.description}
          </p>
        </div>

        {/* Connector Line + Pulsing Dot toward Bottle */}
        <div
          aria-hidden="true"
          className={cn(
            "flex shrink-0 items-center",
            isLeft ? "flex-row" : "flex-row-reverse"
          )}
        >
          <motion.div
            style={{
              scaleX: lineScale,
              transformOrigin: isLeft ? "left center" : "right center",
            }}
            className={cn(
              "h-px w-10 xl:w-16 will-change-transform",
              isLeft
                ? "bg-linear-to-r from-brand-200 to-brand-500"
                : "bg-linear-to-l from-brand-200 to-brand-500"
            )}
          />
          <PulsingDot reducedMotion={reducedMotion} />
        </div>
      </div>
    </motion.div>
  );
}

interface OutlinedStepNumberProps {
  feature: ShowcaseFeature;
  progress: MotionValue<number>;
}

function OutlinedStepNumber({ feature, progress }: OutlinedStepNumberProps) {
  const [inStart, peakStart, peakEnd, outEnd] = feature.range;
  const isFirst = feature.number === "01";
  const isLast = feature.number === "04";

  const opacity = useTransform(
    progress,
    [inStart, peakStart, peakEnd, outEnd],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]
  );

  const y = useTransform(
    progress,
    [inStart, peakStart, peakEnd, outEnd],
    [isFirst ? 0 : 22, 0, 0, isLast ? 0 : -22]
  );

  // Place outlined step number opposite the active callout for visual balance
  const onRightSide = feature.side === "left";

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity, y }}
      className={cn(
        "pointer-events-none absolute inset-y-0 hidden items-center will-change-transform lg:flex",
        onRightSide
          ? "left-[62%] right-0 justify-start pl-6 xl:pl-12"
          : "left-0 right-[62%] justify-end pr-6 xl:pr-12"
      )}
    >
      <span
        className="font-heading text-[7.5rem] font-extrabold leading-none tracking-tighter text-transparent select-none xl:text-[10rem]"
        style={{
          WebkitTextStroke: "1.5px rgba(15, 67, 128, 0.24)",
        }}
      >
        {feature.number}
      </span>
    </motion.div>
  );
}

interface MobileCalloutProps {
  feature: ShowcaseFeature;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}

function MobileCallout({
  feature,
  progress,
  reducedMotion,
}: MobileCalloutProps) {
  const [inStart, peakStart, peakEnd, outEnd] = feature.range;
  const isFirst = feature.number === "01";
  const isLast = feature.number === "04";

  const opacity = useTransform(
    progress,
    [inStart, peakStart, peakEnd, outEnd],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]
  );

  const y = useTransform(
    progress,
    [inStart, peakStart, peakEnd, outEnd],
    [isFirst ? 0 : 18, 0, 0, isLast ? 0 : -16]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center will-change-transform lg:hidden"
    >
      {/* Vertical Connector Line + Pulsing Dot pointing up toward Bottle */}
      <div aria-hidden="true" className="flex flex-col items-center">
        <PulsingDot reducedMotion={reducedMotion} />
        <div className="h-5 w-px bg-linear-to-b from-brand-500 to-brand-200" />
      </div>

      <div className="w-full max-w-sm rounded-3xl border border-white/85 bg-white/80 px-5 py-4 shadow-[0_18px_48px_-16px_rgba(15,67,128,0.14)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkle size={12} duration={3.4} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-500">
              {feature.title}
            </span>
          </div>
          <span
            className="font-heading text-2xl font-extrabold leading-none text-transparent"
            style={{
              WebkitTextStroke: "1.25px rgba(15, 67, 128, 0.35)",
            }}
          >
            {feature.number}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-brand-700/85">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

interface ProgressSegmentProps {
  feature: ShowcaseFeature;
  progress: MotionValue<number>;
  isActive: boolean;
}

function ProgressSegment({
  feature,
  progress,
  isActive,
}: ProgressSegmentProps) {
  const [start, end] = feature.segment;
  const fillScaleX = useTransform(progress, [start, end], [0, 1]);

  return (
    <div className="flex flex-1 flex-col gap-1.5">
      <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em]">
        <span
          className={cn(
            "transition-colors duration-300",
            isActive ? "text-brand-900" : "text-brand-700/45"
          )}
        >
          {feature.number}
        </span>
        <span
          className={cn(
            "hidden truncate text-[10px] uppercase transition-colors duration-300 sm:inline",
            isActive ? "text-brand-700" : "text-brand-700/40"
          )}
        >
          {feature.title}
        </span>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-brand-900/10">
        <motion.div
          style={{ scaleX: fillScaleX, transformOrigin: "0% 50%" }}
          className="h-full w-full rounded-full bg-linear-to-r from-brand-500 to-brand-700 will-change-transform"
        />
      </div>
    </div>
  );
}

/**
 * Scroll-pinned 400vh storytelling section showcasing the Vairello bottle
 * with synchronized scale, tilt, background transitions, 4 feature callouts,
 * outlined step numbers, and a 4-step progress indicator.
 */
export function ProductShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextStep = getStepIndex(latest);
    setActiveStep((prev) => (prev === nextStep ? prev : nextStep));
  });

  const backgroundColor = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [BRAND_COLORS.white, BRAND_COLORS.brand50, BRAND_COLORS.brand200]
  );

  const bottleScale = useTransform(smoothProgress, [0, 1], [0.7, 1.25]);
  const bottleRotate = useTransform(smoothProgress, [0, 1], [-8, 8]);
  const bottleY = useTransform(smoothProgress, [0, 0.5, 1], [18, 0, -18]);
  const glowScale = useTransform(smoothProgress, [0, 0.5, 1], [0.85, 1.08, 1.22]);

  if (shouldReduceMotion) {
    return (
      <section
        id="product-showcase"
        aria-label="Product showcase"
        className="relative w-full bg-linear-to-b from-white via-brand-50 to-brand-200/40 py-20 sm:py-28"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-500">
              <Sparkle size={12} />
              Inside Every Bottle
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
              Engineered for Effortless Clean
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <div className="relative aspect-4/5 w-60 sm:w-75">
                <Image
                  src={IMAGE_PATHS.bottles}
                  alt={PRODUCT_NAME}
                  fill
                  sizes="(max-width: 640px) 240px, 300px"
                  className="object-contain drop-shadow-[0_24px_38px_rgba(10,46,92,0.16)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {SHOWCASE_FEATURES.map((feature) => (
                <div
                  key={feature.number}
                  className="rounded-3xl border border-white/85 bg-white/85 p-6 shadow-[0_18px_48px_-16px_rgba(15,67,128,0.12)]"
                >
                  <span className="font-heading text-sm font-bold text-brand-500">
                    {feature.number}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-bold text-brand-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-brand-700/80">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="product-showcase"
      ref={containerRef}
      aria-label="Product showcase"
      className="relative h-[400vh] w-full"
    >
      <motion.div
        style={{ backgroundColor }}
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-5 pt-18 pb-4 sm:px-8 sm:pt-24 sm:pb-8 lg:px-12"
      >
        {/* Top Subtle Header */}
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/70 bg-white/70 px-3.5 py-1.5 backdrop-blur-md">
            <Sparkle size={12} duration={3.2} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700">
              Closer Look
            </span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700/70">
            Step {SHOWCASE_FEATURES[activeStep]?.number} / 04
          </p>
        </div>

        {/* Center Stage: Bottle + Side Callouts (Desktop) + Bottom Callouts (Mobile) */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center">
          {/* Desktop Outlined Numbers */}
          {SHOWCASE_FEATURES.map((feature) => (
            <OutlinedStepNumber
              key={`num-${feature.number}`}
              feature={feature}
              progress={smoothProgress}
            />
          ))}

          {/* Desktop Side Callouts */}
          {SHOWCASE_FEATURES.map((feature) => (
            <DesktopCallout
              key={`desktop-${feature.number}`}
              feature={feature}
              progress={smoothProgress}
              reducedMotion={Boolean(shouldReduceMotion)}
            />
          ))}

          {/* Center Bottle Showcase */}
          <div
            data-cursor="bottle"
            className="relative z-10 flex items-center justify-center"
          >
            <motion.div
              aria-hidden="true"
              style={{ scale: glowScale }}
              className="pointer-events-none absolute h-56 w-56 rounded-full bg-linear-to-tr from-white/90 via-brand-200/70 to-brand-500/20 blur-3xl will-change-transform sm:h-72 sm:w-72 lg:h-88 lg:w-88"
            />

            <motion.div
              style={{
                scale: bottleScale,
                rotate: bottleRotate,
                y: bottleY,
              }}
              className="relative aspect-4/5 w-36 will-change-transform sm:w-52 lg:w-68"
            >
              <Image
                src={IMAGE_PATHS.bottles}
                alt={PRODUCT_NAME}
                fill
                sizes="(max-width: 640px) 144px, (max-width: 1024px) 208px, 272px"
                className="object-contain drop-shadow-[0_28px_46px_rgba(10,46,92,0.18)] select-none"
              />
            </motion.div>
          </div>

          {/* Mobile Callouts Below Bottle */}
          <div className="relative mt-6 h-34 w-full sm:mt-8 lg:hidden">
            {SHOWCASE_FEATURES.map((feature) => (
              <MobileCallout
                key={`mobile-${feature.number}`}
                feature={feature}
                progress={smoothProgress}
                reducedMotion={Boolean(shouldReduceMotion)}
              />
            ))}
          </div>
        </div>

        {/* Bottom 4-Step Progress Bar */}
        <div className="mx-auto w-full max-w-4xl">
          <div
            aria-label="Product features progress"
            className="flex items-center gap-3 rounded-2xl border border-white/75 bg-white/60 px-4 py-3 shadow-[0_10px_32px_-14px_rgba(15,67,128,0.14)] backdrop-blur-xl sm:gap-5 sm:px-6"
          >
            {SHOWCASE_FEATURES.map((feature, index) => (
              <ProgressSegment
                key={`progress-${feature.number}`}
                feature={feature}
                progress={smoothProgress}
                isActive={activeStep === index}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
