"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { Sparkle } from "@/components/ui";
import { cn } from "@/lib/utils";

type CursorVariant = "default" | "buy" | "bottle" | "hidden";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(callback: () => void): () => void {
  const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getFinePointerSnapshot(): boolean {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot(): boolean {
  return false;
}

/**
 * Custom desktop pointer cursor: a tight brand-blue dot plus a trailing
 * spring-lagged ring that expands into "Buy" over purchase CTAs and morphs
 * into a twinkling Sparkle over bottle showcases. Disabled on touch devices.
 */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  const enabled = isFinePointer && !shouldReduceMotion;

  const [isVisible, setIsVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  const dotX = useSpring(pointerX, { stiffness: 900, damping: 48, mass: 0.25 });
  const dotY = useSpring(pointerY, { stiffness: 900, damping: 48, mass: 0.25 });

  const ringX = useSpring(pointerX, { stiffness: 240, damping: 24, mass: 0.55 });
  const ringY = useSpring(pointerY, { stiffness: 240, damping: 24, mass: 0.55 });

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setIsVisible(true);

      const target = event.target instanceof Element ? event.target : null;
      const cursorZone = target?.closest("[data-cursor]");
      const mode = cursorZone?.getAttribute("data-cursor");

      if (mode === "sponge") {
        setVariant("hidden");
      } else if (mode === "buy") {
        setVariant("buy");
      } else if (mode === "bottle") {
        setVariant("bottle");
      } else {
        setVariant("default");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, pointerX, pointerY]);

  if (!enabled) return null;

  const isHidden = !isVisible || variant === "hidden";

  const ringDimensions =
    variant === "buy"
      ? { width: 68, height: 68 }
      : variant === "bottle"
        ? { width: 56, height: 56 }
        : { width: 38, height: 38 };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Trailing Spring Ring / Buy Badge / Bottle Sparkle */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isHidden ? 0 : 1,
          width: ringDimensions.width,
          height: ringDimensions.height,
        }}
        transition={{
          opacity: { duration: 0.18 },
          width: { type: "spring", stiffness: 320, damping: 26 },
          height: { type: "spring", stiffness: 320, damping: 26 },
        }}
        className={cn(
          "fixed top-0 left-0 flex items-center justify-center rounded-full transition-colors duration-200 will-change-transform",
          variant === "buy" &&
            "border border-white/40 bg-brand-700/95 text-white shadow-[0_14px_30px_-8px_rgba(15,67,128,0.55)] backdrop-blur-md",
          variant === "bottle" &&
            "border border-brand-500/60 bg-white/85 shadow-[0_12px_28px_-8px_rgba(46,143,208,0.4)] backdrop-blur-md",
          variant === "default" &&
            "border-[1.5px] border-brand-500/60 bg-brand-200/10"
        )}
      >
        <AnimatePresence mode="wait">
          {variant === "buy" && (
            <motion.span
              key="buy-label"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="font-heading text-[11px] font-bold uppercase tracking-[0.14em]"
            >
              Buy
            </motion.span>
          )}
          {variant === "bottle" && (
            <motion.span
              key="bottle-sparkle"
              initial={{ scale: 0.5, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.5, rotate: 30, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center justify-center"
            >
              <Sparkle size={22} duration={2.2} className="text-brand-500" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Tight Center Blue Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isHidden || variant !== "default" ? 0 : 1,
          scale: variant === "default" ? 1 : 0.4,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-brand-700 shadow-[0_0_8px_rgba(46,143,208,0.6)] will-change-transform"
      />
    </div>
  );
}
