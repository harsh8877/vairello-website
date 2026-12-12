"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BRAND_NAME, TAGLINE } from "@/lib/constants";

const PRELOADER_SESSION_KEY = "vairello_preloader_seen";

const BURST_RAYS = [
  { id: 1, x: 0, y: -54, size: 12 },
  { id: 2, x: 38, y: -38, size: 10 },
  { id: 3, x: 54, y: 0, size: 12 },
  { id: 4, x: 38, y: 38, size: 10 },
  { id: 5, x: 0, y: 54, size: 12 },
  { id: 6, x: -38, y: 38, size: 10 },
  { id: 7, x: -54, y: 0, size: 12 },
  { id: 8, x: -38, y: -38, size: 10 },
];

/**
 * 2-second once-per-session preloader:
 * 1) Vairello logo mark draws & fades in
 * 2) Center sparkle star bursts
 * 3) Expanding brand-blue circle + radial clip-path portal reveals the page
 */
export function Preloader() {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "intro" | "reveal" | "done">(
    "idle"
  );

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen || shouldReduceMotion) {
      return;
    }

    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }

    const startFrame = window.requestAnimationFrame(() => {
      setPhase("intro");
    });

    const revealTimer = window.setTimeout(() => {
      setPhase("reveal");
    }, 1250);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 2050);

    return () => {
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
    };
  }, [shouldReduceMotion]);

  if (phase === "idle" || phase === "done" || shouldReduceMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
      >
        {/* Base White Curtain */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={
            phase === "reveal"
              ? {
                  opacity: 0,
                  scale: 1.04,
                }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-white"
        >
          {/* Logo Mark + Wordmark Draw/Fade In */}
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-20 w-20 items-center justify-center">
              {/* Center Sparkle Burst Rays */}
              {BURST_RAYS.map((ray) => (
                <motion.span
                  key={ray.id}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{
                    x: [0, ray.x * 0.75, ray.x],
                    y: [0, ray.y * 0.75, ray.y],
                    scale: [0, 1.2, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 0.65,
                    delay: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute rounded-full bg-brand-500"
                  style={{ width: ray.size, height: ray.size }}
                />
              ))}

              {/* Self-Drawing Sparkle Star Emblem */}
              <motion.svg
                viewBox="0 0 64 64"
                fill="none"
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: [0.75, 1.12, 1], opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-16 w-16"
              >
                <defs>
                  <linearGradient
                    id="vairello-preloader-grad"
                    x1="8"
                    y1="8"
                    x2="56"
                    y2="56"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#2E8FD0" />
                    <stop offset="100%" stopColor="#0F4380" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M32 6C34.3 22.1 41.9 29.7 58 32C41.9 34.3 34.3 41.9 32 58C29.7 41.9 22.1 34.3 6 32C22.1 29.7 29.7 22.1 32 6Z"
                  stroke="url(#vairello-preloader-grad)"
                  strokeWidth="2.5"
                  fill="url(#vairello-preloader-grad)"
                  initial={{ pathLength: 0, fillOpacity: 0 }}
                  animate={{ pathLength: 1, fillOpacity: 1 }}
                  transition={{
                    pathLength: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                    fillOpacity: { duration: 0.4, delay: 0.45 },
                  }}
                />
              </motion.svg>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl"
            >
              {BRAND_NAME.toUpperCase()}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.45 }}
              className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-500"
            >
              {TAGLINE}
            </motion.p>
          </div>
        </motion.div>

        {/* Expanding Brand-Blue Circle Reveal Wave (clip-path circle) */}
        <motion.div
          initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 0.95 }}
          animate={
            phase === "reveal"
              ? {
                  clipPath: "circle(150% at 50% 50%)",
                  opacity: [0.95, 0.9, 0],
                }
              : { clipPath: "circle(0% at 50% 50%)", opacity: 0.95 }
          }
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-linear-to-br from-brand-500 via-brand-700 to-brand-900"
        />
      </div>
    </AnimatePresence>
  );
}
