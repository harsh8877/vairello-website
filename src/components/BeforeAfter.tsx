"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeading, Sparkle } from "@/components/ui";
import { cn } from "@/lib/utils";

const INITIAL_PERCENT = 50;

function clampPercent(value: number): number {
  return Math.max(0, Math.min(100, value));
}

/**
 * Interactive Before/After comparison slider with pointer drag (mouse & touch),
 * keyboard arrow support, Motion clip-path reveal, and a one-time first-view
 * hint animation (50% -> 25% -> 75% -> 50%).
 */
export function BeforeAfter() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.45 });

  const hasInteractedRef = useRef(false);
  const hintControlsRef = useRef<AnimationPlaybackControls | null>(null);
  const isDraggingRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [ariaPercent, setAriaPercent] = useState(INITIAL_PERCENT);

  // Horizontal slider position (0% to 100%)
  const x = useMotionValue(INITIAL_PERCENT);
  const dividerLeft = useTransform(x, (value) => `${value}%`);
  const afterClipPath = useTransform(x, (value) => `inset(0 0 0 ${value}%)`);

  useMotionValueEvent(x, "change", (latest) => {
    const rounded = Math.round(latest);
    setAriaPercent((prev) => (prev === rounded ? prev : rounded));
  });

  useEffect(() => {
    if (!isInView || shouldReduceMotion || hasInteractedRef.current) return;

    const controls = animate(x, [50, 25, 75, 50], {
      duration: 2.3,
      delay: 0.25,
      times: [0, 0.32, 0.68, 1],
      ease: "easeInOut",
    });

    hintControlsRef.current = controls;

    return () => {
      controls.stop();
    };
  }, [isInView, shouldReduceMotion, x]);

  const stopIntroHint = () => {
    hasInteractedRef.current = true;
    hintControlsRef.current?.stop();
  };

  const updatePositionFromClientX = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;

    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    x.set(clampPercent(nextPercent));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;

    stopIntroHint();
    isDraggingRef.current = true;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 1 : 5;
    let nextValue: number | null = null;

    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        nextValue = clampPercent(x.get() - step);
        break;
      case "ArrowRight":
      case "ArrowUp":
        nextValue = clampPercent(x.get() + step);
        break;
      case "Home":
        nextValue = 0;
        break;
      case "End":
        nextValue = 100;
        break;
      default:
        return;
    }

    event.preventDefault();
    stopIntroHint();
    x.set(nextValue);
  };

  return (
    <Section id="before-after" padding="md">
      <SectionHeading
        eyebrow="Visible Results"
        title="See the difference."
        align="center"
      />

      <div className="mx-auto mt-12 max-w-5xl lg:mt-14">
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={cn(
            "relative aspect-video w-full touch-none overflow-hidden rounded-3xl border border-brand-200/80 bg-white shadow-[0_24px_60px_-18px_rgba(15,67,128,0.18)] select-none",
            isDragging ? "cursor-grabbing" : "cursor-ew-resize"
          )}
        >
          {/*
            ===================================================================
            REPLACE WITH REAL PHOTOS LATER:
            Replace the two CSS surface layers below with two <Image> components
            from "next/image" (fill + object-cover), keeping the `afterClipPath`
            motion.div wrapper around the "After" image.
            Example:
              <Image src="/images/before.jpg" alt="Tile before cleaning" fill className="object-cover" />
              <motion.div style={{ clipPath: afterClipPath }} className="absolute inset-0">
                <Image src="/images/after.jpg" alt="Tile after Vairello" fill className="object-cover" />
              </motion.div>
            ===================================================================
          */}

          {/* BEFORE LAYER (CSS Tile Grid + Dull Brownish Stain Blobs) */}
          <div className="absolute inset-0 bg-[#eef1f4]">
            {/* Light Tile-Grid Pattern */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-85"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(140, 148, 156, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(140, 148, 156, 0.28) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* Dull Water-Scale Haze */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,154,136,0.18)_0%,rgba(130,122,110,0.08)_65%,transparent_100%)]"
            />

            {/* Blurred Brownish Stain Blobs */}
            <div
              aria-hidden="true"
              className="absolute top-[16%] left-[12%] h-40 w-52 rounded-full bg-[radial-gradient(circle,rgba(132,96,62,0.52)_0%,rgba(154,122,86,0.28)_48%,transparent_75%)] blur-xl sm:h-56 sm:w-72"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-[14%] left-[24%] h-36 w-48 rounded-full bg-[radial-gradient(circle,rgba(116,84,54,0.48)_0%,rgba(146,114,82,0.24)_52%,transparent_76%)] blur-xl sm:h-48 sm:w-64"
            />
            <div
              aria-hidden="true"
              className="absolute top-[36%] left-[44%] h-32 w-44 rounded-full bg-[radial-gradient(circle,rgba(128,95,60,0.42)_0%,rgba(156,128,96,0.2)_50%,transparent_75%)] blur-lg sm:h-44 sm:w-60"
            />
            <div
              aria-hidden="true"
              className="absolute right-[16%] bottom-[22%] h-28 w-40 rounded-full bg-[radial-gradient(circle,rgba(122,90,58,0.38)_0%,rgba(148,118,88,0.18)_50%,transparent_75%)] blur-lg sm:h-40 sm:w-52"
            />

            {/* Before Label */}
            <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center rounded-full border border-stone-400/40 bg-stone-800/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:top-6 sm:left-6 sm:px-3.5 sm:py-1 sm:text-xs">
              Before
            </span>
          </div>

          {/* AFTER LAYER (Same Tile Grid, Clean & Bright + Sparkles, Clipped by x) */}
          <motion.div
            style={{ clipPath: afterClipPath }}
            className="pointer-events-none absolute inset-0 bg-linear-to-br from-white via-[#f7fbff] to-brand-50 will-change-[clip-path]"
          >
            {/* Matching Clean Tile-Grid Pattern */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(46, 143, 208, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(46, 143, 208, 0.14) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* Crisp Luminous Gloss Highlight */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_32%,rgba(255,255,255,0.95)_0%,rgba(232,243,251,0.35)_50%,transparent_80%)]"
            />

            {/* Small Twinkling Sparkle Stars */}
            <Sparkle
              size={18}
              delay={0}
              className="absolute top-[22%] right-[24%] text-brand-500/85"
            />
            <Sparkle
              size={14}
              delay={0.6}
              className="absolute top-[46%] right-[12%] text-brand-700/70"
            />
            <Sparkle
              size={20}
              delay={1.1}
              className="absolute right-[34%] bottom-[22%] text-brand-500/80"
            />
            <Sparkle
              size={13}
              delay={1.6}
              className="absolute top-[28%] left-[56%] text-brand-500/75"
            />

            {/* After Label */}
            <span className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-brand-200/80 bg-brand-700/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-sm backdrop-blur-md sm:top-6 sm:right-6 sm:px-3.5 sm:py-1 sm:text-xs">
              <Sparkle size={10} className="text-brand-200" />
              After
            </span>
          </motion.div>

          {/* Vertical Divider + Keyboard-Accessible Drag Handle */}
          <motion.div
            style={{ left: dividerLeft }}
            className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 will-change-[left]"
          >
            <div className="mx-auto h-full w-0.5 bg-white shadow-[0_0_16px_rgba(10,46,92,0.35)]" />

            <div
              role="slider"
              tabIndex={0}
              aria-label="Before and after comparison slider"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={ariaPercent}
              aria-valuetext={`${ariaPercent}% before, ${100 - ariaPercent}% after`}
              onKeyDown={handleKeyDown}
              className={cn(
                "pointer-events-auto absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-200/90 bg-white text-brand-700 shadow-[0_12px_30px_rgba(10,46,92,0.28)] ring-4 ring-white/50 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-brand-500 sm:h-12 sm:w-12",
                isDragging ? "scale-105 cursor-grabbing" : "hover:scale-105 cursor-ew-resize"
              )}
            >
              <ChevronLeft className="h-4 w-4 -mr-0.5" aria-hidden="true" />
              <ChevronRight className="h-4 w-4 -ml-0.5" aria-hidden="true" />
            </div>
          </motion.div>
        </div>

        <p className="mt-4 text-center text-xs text-brand-700/80 sm:text-sm">
          Results may vary by surface and stain.
        </p>
      </div>
    </Section>
  );
}
