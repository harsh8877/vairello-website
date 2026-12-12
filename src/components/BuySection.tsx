"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MessageCircle, ShoppingBag } from "lucide-react";
import { Button, Section, Sparkle } from "@/components/ui";
import {
  FLIPKART_LINK,
  IMAGE_PATHS,
  MEESHO_LINK,
  PRODUCT_NAME,
  PRODUCT_VOLUME,
} from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

interface BuyBubbleSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const BUY_BUBBLES: BuyBubbleSpec[] = [
  { id: 1, left: "8%", size: 28, duration: 12, delay: 0.4, opacity: 0.25 },
  { id: 2, left: "18%", size: 42, duration: 16, delay: 2.0, opacity: 0.18 },
  { id: 3, left: "30%", size: 20, duration: 11, delay: 3.5, opacity: 0.28 },
  { id: 4, left: "46%", size: 36, duration: 15, delay: 1.2, opacity: 0.2 },
  { id: 5, left: "62%", size: 24, duration: 13, delay: 4.1, opacity: 0.24 },
  { id: 6, left: "75%", size: 48, duration: 18, delay: 0.8, opacity: 0.16 },
  { id: 7, left: "86%", size: 22, duration: 12, delay: 2.9, opacity: 0.26 },
  { id: 8, left: "93%", size: 32, duration: 14, delay: 5.0, opacity: 0.2 },
];

const WHATSAPP_ORDER_MESSAGE =
  "Hi, I want to order Vairello Stain Removal Spray.";

/**
 * Conversion CTA card with gradient surface, animated bubbles and sparkles,
 * overflowing floating bottle with pulsing halo ring, and marketplace links.
 */
export function BuySection() {
  const shouldReduceMotion = useReducedMotion();
  const whatsAppUrl = getWhatsAppUrl(WHATSAPP_ORDER_MESSAGE);

  return (
    <Section id="buy" padding="lg" className="overflow-x-clip pt-24 sm:pt-32">
      <motion.div
        initial={
          shouldReduceMotion ? false : { scale: 0.92, opacity: 0.55 }
        }
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative rounded-[2.5rem] bg-linear-to-br from-brand-700 via-brand-700 to-brand-900 text-white shadow-[0_32px_80px_-20px_rgba(10,46,92,0.45)] will-change-transform"
      >
        {/* Clipped Background Layer (Gradient Highlights, Bubbles & Sparkles) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]"
        >
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="absolute right-0 -bottom-24 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />

          {/* Animated Background Bubbles */}
          {!shouldReduceMotion &&
            BUY_BUBBLES.map((bubble) => (
              <motion.span
                key={bubble.id}
                style={{
                  left: bubble.left,
                  width: bubble.size,
                  height: bubble.size,
                }}
                initial={{ y: "110%", opacity: 0 }}
                animate={{
                  y: ["110%", "-25%"],
                  opacity: [0, bubble.opacity, bubble.opacity, 0],
                }}
                transition={{
                  y: {
                    duration: bubble.duration,
                    delay: bubble.delay,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  opacity: {
                    duration: bubble.duration,
                    delay: bubble.delay,
                    repeat: Infinity,
                    times: [0, 0.15, 0.85, 1],
                  },
                }}
                className="absolute bottom-0 rounded-full border border-white/35 bg-white/10"
              />
            ))}

          {/* Twinkling Sparkles */}
          <Sparkle
            size={18}
            delay={0}
            className="absolute top-10 left-[12%] text-brand-200/75"
          />
          <Sparkle
            size={14}
            delay={0.8}
            className="absolute bottom-12 left-[42%] text-white/60"
          />
          <Sparkle
            size={20}
            delay={1.4}
            className="absolute top-14 right-[10%] text-brand-200/80"
          />
          <Sparkle
            size={14}
            delay={1.9}
            className="absolute right-[26%] bottom-10 text-white/55"
          />
        </div>

        {/* Content Grid */}
        <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-6 pt-4 pb-11 sm:gap-10 sm:px-12 sm:pb-14 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-16">
          {/* Left Column: Copy + Order Buttons */}
          <div className="order-2 mt-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:mt-0 lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-md">
              <Sparkle size={12} className="text-brand-200" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-50">
                Handy {PRODUCT_VOLUME} Spray
              </span>
            </div>

            <h2 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.1]">
              Ready for a cleaner home?
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-50/85 sm:text-lg">
              Bring home {PRODUCT_NAME} for quick, everyday stain care across
              tiles, basins, taps, and kitchen surfaces.
            </p>

            {/* Primary Marketplace Buttons */}
            <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                variant="primary"
                size="lg"
                href={FLIPKART_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="buy"
                className="w-full border-white bg-white text-brand-900 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.28)] hover:border-brand-50 hover:bg-brand-50 hover:text-brand-900 sm:w-auto"
              >
                <ShoppingBag className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <span>Buy on Flipkart</span>
                <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href={MEESHO_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="buy"
                className="w-full border-white/35 bg-white/12 text-white shadow-none backdrop-blur-md hover:border-white hover:bg-white/22 hover:text-white sm:w-auto"
              >
                <span>Buy on Meesho</span>
                <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden="true" />
              </Button>
            </div>

            {/* Secondary WhatsApp Order Button */}
            <div className="mt-4 flex w-full justify-center sm:w-auto lg:justify-start">
              <Button
                variant="secondary"
                size="md"
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border-brand-200/35 bg-brand-900/45 text-brand-50 shadow-none backdrop-blur-md hover:border-brand-200 hover:bg-brand-900/70 hover:text-white sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-brand-200" aria-hidden="true" />
                <span>Order on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Column: Popping Bottle + Pulsing Glowing Ring */}
          <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-5">
            <div
              data-cursor="bottle"
              className="relative -mt-20 flex w-full max-w-68 items-center justify-center sm:-mt-28 sm:max-w-80 lg:-my-28 lg:max-w-92"
            >
              {/* Pulsing Glow Halo */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: [0.95, 1.08, 0.95],
                        opacity: [0.45, 0.78, 0.45],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
                }
                className="pointer-events-none absolute h-56 w-56 rounded-full bg-brand-500/45 blur-3xl sm:h-68 sm:w-68"
              />

              {/* Pulsing Crisp Glowing Ring */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: [0.94, 1.08, 0.94],
                        opacity: [0.35, 0.85, 0.35],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                }
                className="pointer-events-none absolute h-52 w-52 rounded-full border-2 border-brand-200/55 bg-white/5 shadow-[0_0_48px_rgba(191,221,243,0.45)] sm:h-64 sm:w-64"
              />

              {/* Floating Overflowing Bottle */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: [-10, 10],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 2.6,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }
                }
                className="relative z-10 aspect-4/5 w-52 will-change-transform sm:w-64 lg:w-76"
              >
                <Image
                  src={IMAGE_PATHS.bottles}
                  alt={PRODUCT_NAME}
                  fill
                  sizes="(max-width: 640px) 208px, (max-width: 1024px) 256px, 304px"
                  className="object-contain drop-shadow-[0_28px_46px_rgba(4,20,44,0.45)] select-none"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
