"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Lenis from "lenis";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Button, Sparkle } from "@/components/ui";
import {
  FLIPKART_LINK,
  IMAGE_PATHS,
  MEESHO_LINK,
  PRODUCT_NAME,
  SLOGAN,
  TAGLINE,
} from "@/lib/constants";

interface BubbleSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  opacity: number;
}

interface SparkleSpec {
  id: number;
  className: string;
  size: number;
  duration: number;
  delay: number;
}

const SOAP_BUBBLES: BubbleSpec[] = [
  { id: 1, left: "5%", size: 22, duration: 14, delay: 0.2, driftX: 18, opacity: 0.65 },
  { id: 2, left: "11%", size: 38, duration: 19, delay: 2.1, driftX: -22, opacity: 0.48 },
  { id: 3, left: "16%", size: 16, duration: 12, delay: 4.5, driftX: 14, opacity: 0.7 },
  { id: 4, left: "22%", size: 46, duration: 22, delay: 1.0, driftX: 26, opacity: 0.42 },
  { id: 5, left: "27%", size: 20, duration: 15, delay: 6.2, driftX: -16, opacity: 0.62 },
  { id: 6, left: "33%", size: 30, duration: 17, delay: 0.6, driftX: 20, opacity: 0.55 },
  { id: 7, left: "39%", size: 14, duration: 11, delay: 3.4, driftX: -12, opacity: 0.72 },
  { id: 8, left: "44%", size: 52, duration: 24, delay: 5.0, driftX: 24, opacity: 0.38 },
  { id: 9, left: "49%", size: 24, duration: 13, delay: 1.5, driftX: -18, opacity: 0.6 },
  { id: 10, left: "54%", size: 34, duration: 18, delay: 7.4, driftX: 16, opacity: 0.5 },
  { id: 11, left: "59%", size: 18, duration: 12, delay: 2.8, driftX: -14, opacity: 0.68 },
  { id: 12, left: "64%", size: 42, duration: 20, delay: 0.4, driftX: 22, opacity: 0.45 },
  { id: 13, left: "69%", size: 26, duration: 15, delay: 4.9, driftX: -20, opacity: 0.58 },
  { id: 14, left: "74%", size: 16, duration: 11, delay: 1.9, driftX: 12, opacity: 0.72 },
  { id: 15, left: "79%", size: 48, duration: 23, delay: 6.8, driftX: -24, opacity: 0.4 },
  { id: 16, left: "84%", size: 28, duration: 16, delay: 0.9, driftX: 18, opacity: 0.56 },
  { id: 17, left: "88%", size: 20, duration: 13, delay: 3.9, driftX: -15, opacity: 0.64 },
  { id: 18, left: "92%", size: 36, duration: 19, delay: 5.7, driftX: 20, opacity: 0.46 },
  { id: 19, left: "14%", size: 28, duration: 16, delay: 8.1, driftX: -18, opacity: 0.52 },
  { id: 20, left: "76%", size: 22, duration: 14, delay: 8.8, driftX: 16, opacity: 0.62 },
];

const HERO_SPARKLES: SparkleSpec[] = [
  {
    id: 1,
    className: "top-[16%] left-[8%] text-brand-500/75",
    size: 20,
    duration: 3.4,
    delay: 0,
  },
  {
    id: 2,
    className: "top-[24%] left-[44%] hidden sm:inline-block text-brand-500/60",
    size: 16,
    duration: 4.1,
    delay: 0.7,
  },
  {
    id: 3,
    className: "top-[18%] right-[10%] text-brand-700/65",
    size: 26,
    duration: 3.8,
    delay: 1.2,
  },
  {
    id: 4,
    className: "bottom-[26%] left-[6%] hidden md:inline-block text-brand-500/55",
    size: 18,
    duration: 4.4,
    delay: 0.4,
  },
  {
    id: 5,
    className: "bottom-[20%] right-[8%] text-brand-500/80",
    size: 22,
    duration: 3.2,
    delay: 1.6,
  },
];

const HERO_SUBHEADING =
  "Multi Purpose Stain Removal Cleaning Spray for bathroom, tiles, basin and more.";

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

/**
 * Full-viewport Vairello Hero section featuring an animated gradient mesh,
 * 20 rising soap bubbles, 5 twinkling sparkles, masked word-by-word headline
 * reveal, and an interactive floating bottle showcase with mouse parallax.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const isDesktopPointer = useSyncExternalStore(
    subscribeDesktopPointer,
    getDesktopPointerSnapshot,
    getDesktopPointerServerSnapshot
  );
  const enableParallax = isDesktopPointer && !shouldReduceMotion;

  // Continuous gentle bottle float (-14px to +14px over 5s full cycle)
  const floatY = useMotionValue(0);
  const shadowScaleX = useTransform(floatY, [-14, 14], [0.82, 1.1]);
  const shadowScaleY = useTransform(floatY, [-14, 14], [0.84, 1.08]);
  const shadowOpacity = useTransform(floatY, [-14, 14], [0.24, 0.5]);

  // Mouse-move parallax springs for desktop fine-pointer devices
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawShiftX = useMotionValue(0);
  const rawShiftY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 20, mass: 0.65 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const shiftX = useSpring(rawShiftX, springConfig);
  const shiftY = useSpring(rawShiftY, springConfig);

  // Scroll-velocity parallax drift on the floating soap bubbles
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothScrollVelocity = useSpring(scrollVelocity, {
    stiffness: 180,
    damping: 32,
  });
  const bubbleParallaxY = useTransform(
    smoothScrollVelocity,
    [-2000, 0, 2000],
    [48, 0, -48]
  );
  const bubbleParallaxX = useTransform(
    smoothScrollVelocity,
    [-2000, 0, 2000],
    [-14, 0, 14]
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      floatY.set(0);
      return;
    }

    floatY.set(-14);
    const controls = animate(floatY, 14, {
      duration: 2.5,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    });

    return () => controls.stop();
  }, [floatY, shouldReduceMotion]);

  useEffect(() => {
    if (!enableParallax) {
      rawRotateX.set(0);
      rawRotateY.set(0);
      rawShiftX.set(0);
      rawShiftY.set(0);
    }
  }, [enableParallax, rawRotateX, rawRotateY, rawShiftX, rawShiftY]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!enableParallax || !heroRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();
    const normalizedX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normalizedY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    const maxTiltDeg = 7.5;
    const maxShiftPx = 12;

    rawRotateY.set(normalizedX * maxTiltDeg);
    rawRotateX.set(-normalizedY * maxTiltDeg);
    rawShiftX.set(normalizedX * maxShiftPx);
    rawShiftY.set(normalizedY * maxShiftPx);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawShiftX.set(0);
    rawShiftY.set(0);
  };

  const headlineWords = SLOGAN.trim().split(/\s+/);

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-svh w-full flex-col justify-center overflow-hidden bg-linear-to-b from-white via-brand-50/80 to-white pt-28 pb-28 sm:pt-32 sm:pb-32 lg:pb-24"
    >
      {/* Animated Soft Gradient Mesh Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["-6%", "8%", "-4%", "-6%"],
                  y: ["-8%", "6%", "10%", "-8%"],
                  scale: [1, 1.12, 0.96, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[-18%] left-[-12%] h-[60vmax] w-[60vmax] rounded-full bg-brand-200/55 blur-[110px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["8%", "-10%", "4%", "8%"],
                  y: ["6%", "-8%", "4%", "6%"],
                  scale: [1.05, 0.94, 1.1, 1.05],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[12%] right-[-14%] h-[58vmax] w-[58vmax] rounded-full bg-brand-50/95 blur-[100px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: ["-5%", "7%", "-3%", "-5%"],
                  y: ["8%", "-6%", "5%", "8%"],
                  scale: [0.95, 1.08, 1, 0.95],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-24%] left-[18%] h-[54vmax] w-[54vmax] rounded-full bg-brand-200/45 blur-[120px]"
        />

        {/* Crisp white luminosity veil to keep typography contrast effortless */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(255,255,255,0.85),rgba(255,255,255,0.2)_60%,transparent_100%)]" />
      </div>

      {/* 20 Floating Soap Bubbles with Scroll-Speed Parallax Drift */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ y: bubbleParallaxY, x: bubbleParallaxX }}
          className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
        >
          {SOAP_BUBBLES.map((bubble) => (
            <motion.div
              key={bubble.id}
              style={{
                left: bubble.left,
                width: bubble.size,
                height: bubble.size,
              }}
              initial={{ y: "108vh", x: 0, opacity: 0, scale: 0.85 }}
              animate={{
                y: ["108vh", "-16vh"],
                x: [0, bubble.driftX, -bubble.driftX * 0.65, 0],
                opacity: [0, bubble.opacity, bubble.opacity, 0],
                scale: [0.85, 1, 1.04, 0.95],
              }}
              transition={{
                y: {
                  duration: bubble.duration,
                  delay: bubble.delay,
                  repeat: Infinity,
                  ease: "linear",
                },
                x: {
                  duration: bubble.duration * 0.8,
                  delay: bubble.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                opacity: {
                  duration: bubble.duration,
                  delay: bubble.delay,
                  repeat: Infinity,
                  times: [0, 0.1, 0.88, 1],
                  ease: "easeInOut",
                },
                scale: {
                  duration: bubble.duration * 0.6,
                  delay: bubble.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className="absolute top-0 rounded-full border border-white/80 bg-linear-to-br from-white/60 via-brand-50/20 to-brand-200/35 shadow-[inset_0_2px_8px_rgba(255,255,255,0.9),0_4px_16px_rgba(46,143,208,0.08)]"
            >
              {/* Specular soap-bubble highlight */}
              <span className="absolute top-[16%] left-[19%] h-[26%] w-[26%] rounded-full bg-white/90 blur-[0.5px]" />
              <span className="absolute right-[20%] bottom-[18%] h-[12%] w-[12%] rounded-full bg-white/60" />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 5 Twinkling Sparkle Stars */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {HERO_SPARKLES.map((sparkle) => (
          <div key={sparkle.id} className={`absolute ${sparkle.className}`}>
            <Sparkle
              size={sparkle.size}
              duration={sparkle.duration}
              delay={sparkle.delay}
            />
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left / Center Copy Column */}
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          {/* Pill Badge */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200/85 bg-white/80 px-4 py-1.5 shadow-[0_8px_24px_-12px_rgba(15,67,128,0.18)] backdrop-blur-md"
          >
            <Sparkle size={12} duration={3} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700 sm:text-xs">
              {TAGLINE}
            </span>
          </motion.div>

          {/* Masked Word-by-Word Staggered Headline */}
          <h1 className="font-heading text-4xl font-extrabold tracking-[-0.03em] text-brand-900 sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.04]">
            <span className="sr-only">{SLOGAN}</span>
            <span
              aria-hidden="true"
              className="inline-flex flex-wrap justify-center lg:justify-start"
            >
              {headlineWords.map((word, index) => {
                const isSecondHalf = index >= 2;
                return (
                  <span
                    key={`${word}-${index}`}
                    className="mr-[0.26em] inline-block overflow-hidden py-1 last:mr-0"
                  >
                    {shouldReduceMotion ? (
                      <span
                        className={
                          isSecondHalf
                            ? "inline-block bg-linear-to-r from-brand-700 via-brand-500 to-brand-700 bg-clip-text text-transparent"
                            : "inline-block"
                        }
                      >
                        {word}
                      </span>
                    ) : (
                      <motion.span
                        initial={{ y: "112%", opacity: 0 }}
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.14 + index * 0.085,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={
                          isSecondHalf
                            ? "inline-block bg-linear-to-r from-brand-700 via-brand-500 to-brand-700 bg-clip-text text-transparent"
                            : "inline-block"
                        }
                      >
                        {word}
                      </motion.span>
                    )}
                  </span>
                );
              })}
            </span>
          </h1>

          {/* Subheading */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: shouldReduceMotion ? 0 : 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-xl text-base leading-relaxed text-brand-700/85 sm:text-lg lg:text-xl"
          >
            {HERO_SUBHEADING}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            id="hero-cta"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: shouldReduceMotion ? 0 : 0.62,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4 lg:justify-start"
          >
            <Button
              variant="primary"
              size="lg"
              href={FLIPKART_LINK}
              target="_blank"
              data-cursor="buy"
              className="w-full sm:w-auto"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Buy on Flipkart</span>
              <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden="true" />
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href={MEESHO_LINK}
              target="_blank"
              data-cursor="buy"
              className="w-full sm:w-auto"
            >
              <span>Buy on Meesho</span>
              <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        {/* Right / Center Bottle Showcase */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-6">
          <div className="relative flex w-full max-w-85 flex-col items-center justify-center sm:max-w-105 lg:max-w-120">
            {/* Soft Blue Glow Circle Behind Bottle */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scale: 0.82, opacity: 0 }}
              animate={
                shouldReduceMotion
                  ? { scale: 1, opacity: 0.7 }
                  : {
                      scale: [0.96, 1.05, 0.96],
                      opacity: [0.62, 0.85, 0.62],
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="pointer-events-none absolute top-1/2 left-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-tr from-brand-200/85 via-brand-500/20 to-white/90 blur-3xl"
            />

            {/* Secondary Crisp Halo Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-white/25 backdrop-blur-[2px]"
            />

            {/* Bottle Entrance (scale 0.8->1 + blur(12px)->0 + opacity) + Mouse Parallax + Float */}
            <div
              data-cursor="bottle"
              className="relative z-10 w-full perspective-[1100px]"
            >
              <motion.div
                style={
                  enableParallax
                    ? {
                        rotateX,
                        rotateY,
                        x: shiftX,
                        y: shiftY,
                        transformStyle: "preserve-3d",
                      }
                    : undefined
                }
                className="relative mx-auto w-62.5 sm:w-[320px] md:w-90 lg:w-105"
              >
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? false
                      : { scale: 0.8, opacity: 0, filter: "blur(12px)" }
                  }
                  animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
                  }
                >
                  <motion.div
                    style={shouldReduceMotion ? undefined : { y: floatY }}
                    className="relative aspect-4/5 w-full"
                  >
                    <Image
                      src={IMAGE_PATHS.bottles}
                      alt={PRODUCT_NAME}
                      fill
                      sizes="(max-width: 640px) 250px, (max-width: 768px) 320px, (max-width: 1024px) 360px, 420px"
                      preload
                      fetchPriority="high"
                      className="object-contain drop-shadow-[0_26px_42px_rgba(10,46,92,0.16)] select-none"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            {/* Ground Shadow Ellipse Scaling Opposite to Float */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={
                shouldReduceMotion
                  ? { opacity: 0.38, scale: 1 }
                  : { opacity: 1, scale: 1 }
              }
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-0 mt-2 flex w-full justify-center"
            >
              <motion.div
                style={
                  shouldReduceMotion
                    ? { opacity: 0.38 }
                    : {
                        scaleX: shadowScaleX,
                        scaleY: shadowScaleY,
                        opacity: shadowOpacity,
                      }
                }
                className="h-6 w-48 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(10,46,92,0.42)_0%,rgba(46,143,208,0.16)_52%,transparent_75%)] blur-md sm:h-7 sm:w-64"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator: Small Mouse Icon with Dot Moving Down */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: shouldReduceMotion ? 0 : 0.95,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-auto absolute bottom-4 left-1/2 z-10 -translate-x-1/2 sm:bottom-7"
      >
        <a
          href="#benefits"
          aria-label="Scroll to explore benefits"
          onClick={(e) => {
            const target = document.getElementById("benefits");
            if (target) {
              e.preventDefault();
              const lenis = Lenis.get(document.documentElement);
              if (lenis) {
                lenis.scrollTo(target, {
                  offset: 0,
                  duration: 1.15,
                  immediate: Boolean(shouldReduceMotion),
                });
              } else {
                target.scrollIntoView({
                  behavior: shouldReduceMotion ? "auto" : "smooth",
                  block: "start",
                });
              }
            }
          }}
          className="group flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-full p-1"
        >
          <span className="flex h-9 w-5.5 items-start justify-center rounded-full border-2 border-brand-700/35 bg-white/55 p-1.5 backdrop-blur-sm transition-colors group-hover:border-brand-500">
            <motion.span
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, 12],
                      opacity: [1, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeOut",
                    }
              }
              className="block h-1.5 w-1.5 rounded-full bg-brand-700"
            />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
