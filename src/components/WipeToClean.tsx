"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Eraser, RotateCcw, Sparkles } from "lucide-react";
import { Section, SectionHeading, Sparkle } from "@/components/ui";
import { cn } from "@/lib/utils";

const CLEAN_TARGET_PERCENT = 70;

interface SpotlessSparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

const SPOTLESS_BURSTS: SpotlessSparkle[] = [
  { id: 1, x: -120, y: -64, size: 22, delay: 0 },
  { id: 2, x: 118, y: -58, size: 20, delay: 0.05 },
  { id: 3, x: -150, y: 18, size: 16, delay: 0.09 },
  { id: 4, x: 148, y: 24, size: 18, delay: 0.06 },
  { id: 5, x: -75, y: 74, size: 18, delay: 0.12 },
  { id: 6, x: 82, y: 68, size: 22, delay: 0.08 },
];

const STAIN_SPECS = [
  { xPct: 0.22, yPct: 0.3, rPct: 0.16, inner: "rgba(122, 86, 52, 0.68)", outer: "rgba(156, 122, 88, 0.28)" },
  { xPct: 0.52, yPct: 0.44, rPct: 0.2, inner: "rgba(110, 78, 46, 0.72)", outer: "rgba(148, 114, 80, 0.3)" },
  { xPct: 0.78, yPct: 0.34, rPct: 0.15, inner: "rgba(130, 96, 62, 0.62)", outer: "rgba(164, 130, 96, 0.24)" },
  { xPct: 0.35, yPct: 0.72, rPct: 0.17, inner: "rgba(118, 84, 52, 0.66)", outer: "rgba(152, 118, 84, 0.28)" },
  { xPct: 0.68, yPct: 0.7, rPct: 0.16, inner: "rgba(126, 92, 58, 0.64)", outer: "rgba(158, 126, 92, 0.26)" },
];

function paintDirtyLayer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;

  const { width, height } = canvas;
  if (width === 0 || height === 0) return;

  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, width, height);

  // Dull haze layer over the clean surface
  ctx.fillStyle = "rgba(218, 212, 204, 0.86)";
  ctx.fillRect(0, 0, width, height);

  // Subtle tile grime lines
  ctx.strokeStyle = "rgba(130, 120, 108, 0.22)";
  ctx.lineWidth = Math.max(1, width * 0.0015);
  const step = Math.max(36, Math.round(width / 14));
  for (let gx = step; gx < width; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let gy = step; gy < height; gy += step) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }

  // Blurred brown stain blobs
  const baseDim = Math.min(width, height);
  for (const stain of STAIN_SPECS) {
    const cx = stain.xPct * width;
    const cy = stain.yPct * height;
    const radius = stain.rPct * baseDim * 1.4;

    const grad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius);
    grad.addColorStop(0, stain.inner);
    grad.addColorStop(0.55, stain.outer);
    grad.addColorStop(1, "rgba(156, 122, 88, 0)");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function measureClearedPercent(canvas: HTMLCanvasElement): number {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || canvas.width === 0 || canvas.height === 0) return 0;

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const stride = 16; // Inspect every 16th pixel for fast O(1)-feel calculation
  let totalSampled = 0;
  let clearedSampled = 0;

  for (let y = 0; y < canvas.height; y += stride) {
    const rowOffset = y * canvas.width * 4;
    for (let x = 0; x < canvas.width; x += stride) {
      const alpha = data[rowOffset + x * 4 + 3];
      totalSampled += 1;
      if (alpha < 50) {
        clearedSampled += 1;
      }
    }
  }

  if (totalSampled === 0) return 0;
  return Math.round((clearedSampled / totalSampled) * 100);
}

/**
 * Interactive canvas-based "Wipe to Clean" card:
 * Drag mouse or finger with a sponge cursor to erase blurred brown stains.
 * At 70% cleaned, auto-clears the remaining overlay and bursts sparkles with "Spotless!".
 */
export function WipeToClean() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const isDrawingRef = useRef(false);
  const lastMeasureTimeRef = useRef(0);

  const [cleanedPercent, setCleanedPercent] = useState(0);
  const [isSpotless, setIsSpotless] = useState(false);
  const [spongePos, setSpongePos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const syncCanvasSizeAndRepaint = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const nextWidth = Math.max(1, Math.round(rect.width));
    const nextHeight = Math.max(1, Math.round(rect.height));

    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
      canvas.width = nextWidth;
      canvas.height = nextHeight;
      if (!isSpotless) {
        paintDirtyLayer(canvas);
      }
    }
  }, [isSpotless]);

  useEffect(() => {
    syncCanvasSizeAndRepaint();
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => syncCanvasSizeAndRepaint());
    observer.observe(container);
    return () => observer.disconnect();
  }, [syncCanvasSizeAndRepaint]);

  const eraseAt = (localX: number, localY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isSpotless) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const brushRadius = Math.max(26, Math.min(44, canvas.width * 0.055));

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushRadius * 2;
    ctx.shadowColor = "rgba(0,0,0,1)";
    ctx.shadowBlur = 14;

    const prev = lastPointRef.current;
    ctx.beginPath();
    if (prev) {
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(localX, localY);
    } else {
      ctx.moveTo(localX, localY);
      ctx.lineTo(localX + 0.1, localY + 0.1);
    }
    ctx.strokeStyle = "rgba(0,0,0,1)";
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = { x: localX, y: localY };

    const now = performance.now();
    if (now - lastMeasureTimeRef.current > 90) {
      lastMeasureTimeRef.current = now;
      const pct = measureClearedPercent(canvas);
      setCleanedPercent(pct);
      if (pct >= CLEAN_TARGET_PERCENT) {
        setIsSpotless(true);
        setCleanedPercent(100);
      }
    }
  };

  const getLocalCoords = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    if (isSpotless) return;

    isDrawingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);

    const coords = getLocalCoords(event.clientX, event.clientY);
    lastPointRef.current = coords;
    setSpongePos({ x: coords.x, y: coords.y, visible: true });
    eraseAt(coords.x, coords.y);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const coords = getLocalCoords(event.clientX, event.clientY);
    setSpongePos({ x: coords.x, y: coords.y, visible: !isSpotless });

    if (!isDrawingRef.current || isSpotless) return;
    eraseAt(coords.x, coords.y);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (isDrawingRef.current && canvasRef.current && !isSpotless) {
      const pct = measureClearedPercent(canvasRef.current);
      setCleanedPercent(pct);
      if (pct >= CLEAN_TARGET_PERCENT) {
        setIsSpotless(true);
        setCleanedPercent(100);
      }
    }

    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (event.pointerType !== "mouse") {
      setSpongePos((prev) => ({ ...prev, visible: false }));
    }
  };

  const handleReset = () => {
    setIsSpotless(false);
    setCleanedPercent(0);
    lastPointRef.current = null;
    if (canvasRef.current) {
      paintDirtyLayer(canvasRef.current);
    }
  };

  const handleInstantClean = () => {
    setIsSpotless(true);
    setCleanedPercent(100);
  };

  return (
    <Section id="wipe-to-clean" padding="md">
      <SectionHeading
        eyebrow="Interactive Demo"
        title="Wipe to reveal the shine."
        description="Drag your mouse or finger across the stained surface to clear it with Vairello."
        align="center"
      />

      <div className="mx-auto mt-10 max-w-4xl lg:mt-12">
        <div
          ref={containerRef}
          data-cursor="sponge"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={() => {
            isDrawingRef.current = false;
            lastPointRef.current = null;
            setSpongePos((prev) => ({ ...prev, visible: false }));
          }}
          className={cn(
            "relative min-h-72 w-full touch-none overflow-hidden rounded-3xl border border-brand-200/80 bg-linear-to-br from-white via-[#f7fbff] to-brand-50 shadow-[0_24px_60px_-18px_rgba(15,67,128,0.16)] select-none sm:aspect-video",
            !isSpotless && "cursor-none"
          )}
        >
          {/* Underlying Clean Bright Tile Surface */}
          <div className="absolute inset-0">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(46, 143, 208, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(46, 143, 208, 0.14) 1px, transparent 1px)",
                backgroundSize: "52px 52px",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.92),rgba(232,243,251,0.35)_60%,transparent_90%)]"
            />

            {/* Ambient Sparkles on Clean Layer */}
            <Sparkle size={18} delay={0} className="absolute top-[20%] left-[18%]" />
            <Sparkle size={14} delay={0.6} className="absolute top-[28%] right-[22%]" />
            <Sparkle size={20} delay={1.1} className="absolute bottom-[24%] left-[30%]" />
            <Sparkle size={16} delay={1.5} className="absolute right-[18%] bottom-[22%]" />
          </div>

          {/* Canvas Dirty Overlay */}
          <motion.canvas
            ref={canvasRef}
            animate={{ opacity: isSpotless ? 0 : 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          />

          {/* Top Progress Pill */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-brand-900 shadow-sm backdrop-blur-md">
            <Eraser className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
            <span className="tabular-nums">
              {isSpotless ? "100% Cleaned" : `${cleanedPercent}% Cleaned`}
            </span>
          </div>

          {/* "Spotless!" Celebration + Sparkle Burst */}
          <AnimatePresence>
            {isSpotless && (
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.8 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
              >
                {!shouldReduceMotion &&
                  SPOTLESS_BURSTS.map((burst) => (
                    <motion.span
                      key={burst.id}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                      animate={{
                        x: burst.x,
                        y: burst.y,
                        scale: [0, 1.3, 1],
                        opacity: [0, 1, 0.9],
                      }}
                      transition={{
                        duration: 0.65,
                        delay: burst.delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute"
                    >
                      <Sparkle size={burst.size} duration={2.4} />
                    </motion.span>
                  ))}

                <div className="flex items-center gap-3 rounded-full border border-brand-200/90 bg-white/90 px-7 py-3.5 shadow-[0_18px_48px_-12px_rgba(15,67,128,0.28)] backdrop-blur-xl">
                  <Sparkles className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  <span className="font-heading text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl">
                    Spotless!
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Small Sponge Cursor inside Canvas */}
          {spongePos.visible && !isSpotless && (
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(${spongePos.x}px, ${spongePos.y}px, 0) translate(-50%, -50%) rotate(-12deg)`,
              }}
              className="pointer-events-none absolute top-0 left-0 z-30 flex h-11 w-14 items-center justify-center rounded-xl border-2 border-brand-500/70 bg-linear-to-b from-brand-50 to-brand-200/90 shadow-[0_10px_24px_rgba(15,67,128,0.28)]"
            >
              <span className="h-1.5 w-8 rounded-full bg-brand-500/35" />
            </div>
          )}
        </div>

        {/* Helper Controls (also supports keyboard / reduced-motion users) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-xs text-brand-700/80 sm:text-sm">
            Drag to wipe away stains. Reach {CLEAN_TARGET_PERCENT}% to finish automatically.
          </p>

          <div className="flex items-center gap-2.5">
            {!isSpotless && (
              <button
                type="button"
                onClick={handleInstantClean}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white/85 px-4 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <Sparkles className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
                <span>Wipe clean</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white/85 px-4 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset stains</span>
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
