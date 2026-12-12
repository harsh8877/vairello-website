"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  Bath,
  Check,
  ChefHat,
  Droplet,
  Grid2x2,
  ShowerHead,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading, Sparkle } from "@/components/ui";
import { cn } from "@/lib/utils";

interface UseCaseSpec {
  id: string;
  label: string;
  title: string;
  description: string;
  tips: [string, string, string];
  icon: LucideIcon;
}

const AUTOPLAY_DURATION_MS = 5000;

const USE_CASES: UseCaseSpec[] = [
  {
    id: "tiles",
    label: "Tiles",
    title: "Bathroom & Floor Tiles",
    description:
      "Helps lift everyday soap residue and water marks from wall and floor tiles. Restores a bright, clean finish without heavy scrubbing.",
    tips: [
      "Spray evenly across tile surface",
      "Wait 10–15 seconds for tough spots",
      "Wipe clean with a damp cloth",
    ],
    icon: Grid2x2,
  },
  {
    id: "basin",
    label: "Basin",
    title: "Wash Basin & Counter",
    description:
      "Cuts through toothpaste smudges, soap film, and daily water splashes around ceramic basins. Leaves porcelain looking fresh and spotless.",
    tips: [
      "Mist directly inside the basin bowl",
      "Focus around drain and rim edges",
      "Rinse or wipe with a soft microfiber cloth",
    ],
    icon: Droplet,
  },
  {
    id: "toilet",
    label: "Toilet",
    title: "Toilet Rim & Exterior",
    description:
      "Designed for quick everyday freshening around outer ceramic surfaces, lids, and rims. Helps lift stubborn surface marks effortlessly.",
    tips: [
      "Spray lightly onto exterior ceramic surfaces",
      "Let formula sit briefly on visible marks",
      "Wipe dry with a clean cloth or tissue",
    ],
    icon: Sparkles,
  },
  {
    id: "bathtub",
    label: "Bathtub",
    title: "Bathtub & Enamel",
    description:
      "Clears away bath rings and water buildup along tub walls and ledges. Smooth, rinse-friendly care that leaves the surface bright.",
    tips: [
      "Spray along the waterline ring",
      "Allow a few seconds before wiping",
      "Rinse gently with clean water",
    ],
    icon: Bath,
  },
  {
    id: "taps",
    label: "Taps",
    title: "Taps & Chrome Fixtures",
    description:
      "Lifts dried water spots and fingerprints from taps, shower heads, and metal handles. Brings back a crisp, streak-free shine.",
    tips: [
      "Apply a light mist onto taps and handles",
      "Wipe immediately along the metal finish",
      "Buff dry for a mirror-clear look",
    ],
    icon: ShowerHead,
  },
  {
    id: "kitchen-platform",
    label: "Kitchen Platform",
    title: "Kitchen Platform & Sink",
    description:
      "Handles everyday kitchen spills, light grease smudges, and sink splashes on countertops. Keeps prep areas neat and tidy in seconds.",
    tips: [
      "Spray across cleared countertop zones",
      "Wipe away spills with a clean sponge",
      "Follow with a dry cloth for a fresh finish",
    ],
    icon: ChefHat,
  },
];

/**
 * Interactive surface showcase with animated pill tabs (Motion layoutId),
 * 5-second auto-play progress indicator that pauses on hover and stops on
 * manual selection, and a smoothly transitioning detail card.
 */
export function UseCases() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [hasUserClicked, setHasUserClicked] = useState(false);

  const progress = useMotionValue(0);
  const elapsedRef = useRef(0);
  const tabButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isAutoPlaying =
    !hasUserClicked && !isHovered && !Boolean(shouldReduceMotion);

  useEffect(() => {
    if (!isAutoPlaying) return;

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= AUTOPLAY_DURATION_MS) {
        elapsedRef.current = 0;
        progress.set(0);
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % USE_CASES.length);
      } else {
        progress.set(elapsedRef.current / AUTOPLAY_DURATION_MS);
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isAutoPlaying, progress]);

  const handleTabClick = (index: number) => {
    setHasUserClicked(true);
    elapsedRef.current = 0;
    progress.set(0);
    setDirection(index >= activeIndex ? 1 : -1);
    setActiveIndex(index);

    // Keep clicked pill comfortably visible inside the mobile horizontal scroll row
    tabButtonRefs.current[index]?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const activeCase = USE_CASES[activeIndex];
  const ActiveIcon = activeCase.icon;

  return (
    <Section id="where-to-use" padding="md">
      <SectionHeading
        eyebrow="Where to use"
        title="One spray. Every surface."
        align="center"
      />

      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="mt-12 flex flex-col items-center lg:mt-14"
      >
        {/* Horizontal Animated Pill Tabs (scrollable snap row on mobile) */}
        <div
          role="tablist"
          aria-label="Supported cleaning surfaces"
          className="-mx-1 flex w-[calc(100%+0.5rem)] max-w-none snap-x snap-mandatory items-center gap-1.5 overflow-x-auto rounded-full border border-brand-200/75 bg-white/75 px-2 py-1.5 shadow-[0_12px_36px_-14px_rgba(15,67,128,0.12)] backdrop-blur-xl scrollbar-none sm:mx-0 sm:w-auto sm:max-w-full sm:justify-center sm:p-1.5 [&::-webkit-scrollbar]:hidden"
        >
          {USE_CASES.map((item, index) => {
            const isActive = index === activeIndex;
            const ItemIcon = item.icon;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabButtonRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                onClick={() => handleTabClick(index)}
                className={cn(
                  "relative inline-flex shrink-0 snap-center items-center gap-2 overflow-hidden rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:px-5",
                  isActive
                    ? "text-white"
                    : "text-brand-700 hover:text-brand-900"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="use-case-active-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 30 }
                    }
                    className="absolute inset-0 z-0 rounded-full bg-linear-to-r from-brand-700 to-brand-500 shadow-[0_8px_20px_-6px_rgba(15,67,128,0.45)]"
                  />
                )}

                <ItemIcon
                  className={cn(
                    "relative z-10 h-4 w-4 transition-colors",
                    isActive ? "text-brand-200" : "text-brand-500"
                  )}
                  aria-hidden="true"
                />
                <span className="relative z-10 whitespace-nowrap">
                  {item.label}
                </span>

                {/* Thin 5-second Auto-Play Progress Line Under Active Tab */}
                {isActive && !hasUserClicked && !shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    style={{ scaleX: progress, transformOrigin: "0% 50%" }}
                    className="pointer-events-none absolute inset-x-3.5 bottom-1 z-10 h-0.5 rounded-full bg-white/85"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Detail Card with AnimatePresence */}
        <div className="mt-8 w-full max-w-5xl">
          <div className="overflow-hidden rounded-3xl border border-brand-200/75 bg-white/85 p-6 shadow-[0_22px_56px_-18px_rgba(15,67,128,0.14)] backdrop-blur-xl sm:p-10 lg:p-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCase.id}
                role="tabpanel"
                id={`panel-${activeCase.id}`}
                aria-labelledby={`tab-${activeCase.id}`}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: direction * 24, scale: 0.985 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -20, scale: 0.985 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.1 }
                    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                }
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left Column: Title, Description, 3 Check Tips */}
                <div className="flex flex-col items-start text-left lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700">
                    <Sparkle size={11} duration={3} />
                    <span>{activeCase.label}</span>
                  </div>

                  <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
                    {activeCase.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-brand-700/80">
                    {activeCase.description}
                  </p>

                  <ul className="mt-6 flex w-full flex-col gap-3">
                    {activeCase.tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-3 text-sm text-brand-900/85"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-700">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: Surface Visual Area */}
                <div className="lg:col-span-6">
                  {/* replace with real photo */}
                  <div className="relative flex aspect-4/3 w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-brand-200/70 bg-linear-to-br from-brand-50 via-white to-brand-200/75 p-8 shadow-inner">
                    {/* Ambient Glow Rings */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-brand-200/55 blur-3xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-brand-500/15 blur-3xl"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 rounded-2xl border border-white/75"
                    />

                    {/* Twinkling Corner Sparkles */}
                    <Sparkle
                      size={18}
                      delay={0.2}
                      className="absolute top-8 left-8 text-brand-500/70"
                    />
                    <Sparkle
                      size={14}
                      delay={1.1}
                      className="absolute right-8 bottom-8 text-brand-700/60"
                    />

                    {/* Large Surface Icon + Label */}
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/90 bg-white/80 text-brand-700 shadow-[0_18px_40px_-14px_rgba(15,67,128,0.18)] backdrop-blur-md sm:h-28 sm:w-28">
                        <ActiveIcon
                          className="h-12 w-12 stroke-[1.6] sm:h-14 sm:w-14"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-5 font-heading text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
                        {activeCase.label}
                      </p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-brand-500">
                        Surface Care Preview
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
