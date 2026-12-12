"use client";

import React, { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  Droplets,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
  SprayCan,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading, Sparkle } from "@/components/ui";
import { IMAGE_PATHS, PRODUCT_NAME, SLOGAN } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BenefitCardSpec {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  gridClassName: string;
  featured?: boolean;
  accent?: boolean;
}

const BENEFIT_CARDS: BenefitCardSpec[] = [
  {
    id: "multi-purpose",
    title: "Multi Purpose",
    description: "use on tiles, basin, toilet and more",
    icon: Layers,
    gridClassName: "md:col-span-2 lg:col-span-7 lg:row-span-2",
    featured: true,
  },
  {
    id: "stain-removal",
    title: "Stain Removal",
    description: "helps lift stubborn marks",
    icon: Droplets,
    gridClassName: "lg:col-span-5",
  },
  {
    id: "easy-to-use",
    title: "Easy To Use",
    description: "spray, wait, wipe",
    icon: SprayCan,
    gridClassName: "lg:col-span-5",
  },
  {
    id: "streak-free-shine",
    title: "Streak-free Shine",
    description: "leaves surfaces looking fresh",
    icon: Sparkles,
    gridClassName: "lg:col-span-3",
  },
  {
    id: "handy-200ml",
    title: "Handy 200ml",
    description: "compact bottle with trigger sprayer",
    icon: Package,
    gridClassName: "lg:col-span-4",
  },
  {
    id: "quality-trust",
    title: "Quality You Can Trust",
    description: SLOGAN,
    icon: ShieldCheck,
    gridClassName: "md:col-span-2 lg:col-span-5",
    accent: true,
  },
];

interface SparkleBurstItem {
  id: number;
  baseClassName: string;
  burstX: number;
  burstY: number;
  size: number;
  delay: number;
}

const FEATURE_SPARKLE_BURSTS: SparkleBurstItem[] = [
  {
    id: 1,
    baseClassName: "top-10 right-14",
    burstX: -18,
    burstY: -22,
    size: 18,
    delay: 0,
  },
  {
    id: 2,
    baseClassName: "top-22 right-6",
    burstX: 16,
    burstY: -16,
    size: 14,
    delay: 0.05,
  },
  {
    id: 3,
    baseClassName: "bottom-24 right-44",
    burstX: -24,
    burstY: 10,
    size: 16,
    delay: 0.08,
  },
  {
    id: 4,
    baseClassName: "bottom-12 right-12",
    burstX: 20,
    burstY: 16,
    size: 20,
    delay: 0.04,
  },
  {
    id: 5,
    baseClassName: "top-1/2 right-28",
    burstX: -12,
    burstY: -24,
    size: 13,
    delay: 0.1,
  },
];

const DESKTOP_POINTER_QUERY =
  "(min-width: 768px) and (hover: hover) and (pointer: fine)";

function subscribeDesktopPointer(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(DESKTOP_POINTER_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getDesktopPointerSnapshot(): boolean {
  return window.matchMedia(DESKTOP_POINTER_QUERY).matches;
}

function getDesktopPointerServerSnapshot(): boolean {
  return false;
}

interface BentoCardProps {
  card: BenefitCardSpec;
  index: number;
  enableTilt: boolean;
  reducedMotion: boolean;
}

function BentoCard({ card, index, enableTilt, reducedMotion }: BentoCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // 3D tilt springs
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const tiltConfig = { stiffness: 220, damping: 22, mass: 0.55 };
  const rotateX = useSpring(rawRotateX, tiltConfig);
  const rotateY = useSpring(rawRotateY, tiltConfig);

  // Cursor-following radial glow inside card
  const rawGlowX = useMotionValue(180);
  const rawGlowY = useMotionValue(120);
  const glowX = useSpring(rawGlowX, { stiffness: 300, damping: 28 });
  const glowY = useSpring(rawGlowY, { stiffness: 300, damping: 28 });
  const cursorGlowBackground = useMotionTemplate`radial-gradient(260px circle at ${glowX}px ${glowY}px, rgba(46, 143, 208, 0.16), rgba(191, 221, 243, 0.08) 45%, transparent 75%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;

    rawGlowX.set(localX);
    rawGlowY.set(localY);

    if (!enableTilt) return;

    const normalizedX = (localX / rect.width - 0.5) * 2;
    const normalizedY = (localY / rect.height - 0.5) * 2;
    const maxTilt = card.featured ? 4.5 : 6.5;

    rawRotateY.set(normalizedX * maxTilt);
    rawRotateX.set(-normalizedY * maxTilt);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const Icon = card.icon;

  return (
    <motion.div
      initial={
        reducedMotion ? false : { opacity: 0, y: 40, filter: "blur(10px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: 0.55,
              delay: index * 0.065,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className={cn("perspective-distant", card.gridClassName)}
    >
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          enableTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={cn(
          "group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-[border-color,box-shadow] duration-300 will-change-transform xl:p-7",
          card.featured && "min-h-88 sm:min-h-104",
          card.accent
            ? "border-brand-200/80 bg-linear-to-br from-white/90 via-brand-50/85 to-brand-200/45 shadow-[0_18px_48px_-16px_rgba(15,67,128,0.14)] backdrop-blur-xl hover:border-brand-500/45 hover:shadow-[0_24px_56px_-16px_rgba(15,67,128,0.2)]"
            : "border-brand-200/70 bg-white/80 shadow-[0_18px_48px_-16px_rgba(15,67,128,0.12)] backdrop-blur-xl hover:border-brand-500/40 hover:shadow-[0_24px_56px_-16px_rgba(15,67,128,0.18)]",
        )}
      >
        {/* Cursor-Following Radial Blue Glow */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: cursorGlowBackground }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 z-0"
          />
        )}

        {/* Featured Card Slowly Rotating Soft Gradient Background */}
        {card.featured && (
          <motion.div
            aria-hidden="true"
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={
              reducedMotion
                ? undefined
                : { duration: 28, repeat: Infinity, ease: "linear" }
            }
            className="pointer-events-none absolute -right-24 -bottom-24 z-0 h-96 w-96 rounded-full bg-[conic-gradient(from_0deg,rgba(191,221,243,0.48),rgba(255,255,255,0.2),rgba(46,143,208,0.22),rgba(232,243,251,0.55),rgba(191,221,243,0.48))] blur-2xl will-change-transform sm:h-112 sm:w-md"
          />
        )}

        {/* Icon Badge with Hover Bounce */}
        <div className="relative z-10 flex items-center justify-between">
          <motion.div
            animate={
              !reducedMotion && isHovered
                ? {
                    y: [0, -6, 0],
                    scale: [1, 1.12, 1],
                    rotate: [0, -7, 4, 0],
                  }
                : { y: 0, scale: 1, rotate: 0 }
            }
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-200/80 bg-brand-50/90 text-brand-700 shadow-xs transition-colors duration-300 group-hover:border-brand-500/40 group-hover:bg-brand-500 group-hover:text-white"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </motion.div>

          {card.featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200/80 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-700 backdrop-blur-sm">
              <Sparkle size={10} duration={3} />
              Core Formula
            </span>
          )}
        </div>

        {/* Card Copy */}
        <div
          className={cn(
            "relative z-10 mt-8",
            card.featured && "max-w-xs sm:mt-auto sm:pr-4",
          )}
        >
          <h3 className="font-heading text-lg font-bold tracking-tight text-brand-900 sm:text-xl xl:text-2xl">
            {card.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-700/80 sm:text-base">
            {card.description}
          </p>
        </div>

        {/* Featured Card Cropped Bottle Showcase + Sparkle Burst */}
        {card.featured && (
          <div
            data-cursor="bottle"
            aria-hidden="true"
            className="pointer-events-auto relative -mb-6 flex h-44 w-full justify-end overflow-hidden sm:absolute sm:right-2 sm:bottom-0 sm:mb-0 sm:h-76 sm:w-64 lg:right-4 lg:h-84 lg:w-72"
          >
            <motion.div
              animate={
                !reducedMotion && isHovered
                  ? { scale: 1.04, y: -4 }
                  : { scale: 1, y: 0 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-48 translate-y-4 sm:w-full sm:translate-y-8"
            >
              <Image
                src={IMAGE_PATHS.bottles}
                alt={PRODUCT_NAME}
                fill
                sizes="(max-width: 640px) 192px, 288px"
                className="object-contain object-bottom drop-shadow-[0_20px_32px_rgba(10,46,92,0.16)] select-none"
              />
            </motion.div>

            {/* Sparkle Burst on Hover */}
            {!reducedMotion &&
              FEATURE_SPARKLE_BURSTS.map((burst) => (
                <motion.div
                  key={burst.id}
                  initial={false}
                  animate={
                    isHovered
                      ? {
                          opacity: [0, 1, 0.85],
                          scale: [0.2, 1.25, 0.95],
                          x: burst.burstX,
                          y: burst.burstY,
                          rotate: [0, 28, 45],
                        }
                      : {
                          opacity: 0,
                          scale: 0.2,
                          x: 0,
                          y: 0,
                          rotate: 0,
                        }
                  }
                  transition={{
                    duration: 0.55,
                    delay: isHovered ? burst.delay : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn("absolute z-10", burst.baseClassName)}
                >
                  <Sparkle size={burst.size} duration={2.8} />
                </motion.div>
              ))}
          </div>
        )}
      </motion.article>
    </motion.div>
  );
}

/**
 * Bento-style Benefits grid featuring 6 interactive 3D-tilt cards,
 * cursor-following blue glow, icon bounce, and a featured bottle card.
 */
export function Benefits() {
  const shouldReduceMotion = useReducedMotion();
  const isDesktopPointer = useSyncExternalStore(
    subscribeDesktopPointer,
    getDesktopPointerSnapshot,
    getDesktopPointerServerSnapshot,
  );

  const enableTilt = isDesktopPointer && !shouldReduceMotion;

  return (
    <Section id="benefits" padding="md">
      <SectionHeading
        eyebrow="Why Vairello"
        title="Clean that you can see."
        align="center"
      />

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-6">
        {BENEFIT_CARDS.map((card, index) => (
          <BentoCard
            key={card.id}
            card={card}
            index={index}
            enableTilt={enableTilt}
            reducedMotion={Boolean(shouldReduceMotion)}
          />
        ))}
      </div>
    </Section>
  );
}
