"use client";

import React, { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui";
import { DUMMY_REVIEWS, type ReviewItem } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TOP_ROW_REVIEWS = DUMMY_REVIEWS.slice(0, 4);
const BOTTOM_ROW_REVIEWS = DUMMY_REVIEWS.slice(4, 8);
const MARQUEE_SPEED_PERCENT_PER_SECOND = 2.1;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

interface ReviewCardProps {
  review: ReviewItem;
  reducedMotion: boolean;
  className?: string;
}

function ReviewCard({ review, reducedMotion, className }: ReviewCardProps) {
  const initials = getInitials(review.name);
  const stars = Array.from({ length: 5 }, (_, idx) => idx < review.rating);

  return (
    <article
      className={cn(
        "glass flex h-full flex-col justify-between rounded-3xl p-6 transition-colors duration-300 hover:border-brand-500/45 hover:bg-white/65",
        className
      )}
    >
      <div>
        {/* Sequential 5-Star Rating */}
        <div
          aria-label={`${review.rating} out of 5 stars`}
          className="flex items-center gap-1"
        >
          {stars.map((filled, starIndex) => (
            <span key={starIndex} className="relative inline-flex h-4 w-4">
              <Star
                className="h-4 w-4 text-brand-200"
                aria-hidden="true"
              />
              {filled && (
                <motion.span
                  aria-hidden="true"
                  initial={
                    reducedMotion ? false : { scale: 0.35, opacity: 0 }
                  }
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.28,
                          delay: starIndex * 0.085,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="absolute inset-0 inline-flex"
                >
                  <Star className="h-4 w-4 fill-brand-500 text-brand-500" />
                </motion.span>
              )}
            </span>
          ))}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-brand-900/85 sm:text-[15px]">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Reviewer Avatar & Location */}
      <div className="mt-5 flex items-center gap-3 pt-2">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand-500 to-brand-700 font-heading text-xs font-bold tracking-wide text-white shadow-sm"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-bold text-brand-900">
            {review.name}
          </p>
          <p className="truncate text-xs font-medium text-brand-700/70">
            {review.city}
          </p>
        </div>
      </div>
    </article>
  );
}

interface ReviewMarqueeRowProps {
  reviews: ReviewItem[];
  direction: "left" | "right";
  reducedMotion: boolean;
}

function ReviewMarqueeRow({
  reviews,
  direction,
  reducedMotion,
}: ReviewMarqueeRowProps) {
  const isHoveredRef = useRef(false);
  const baseX = useMotionValue(direction === "left" ? 0 : -50);
  const x = useTransform(baseX, (value) => `${value}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || isHoveredRef.current) return;

    const clampedSeconds = Math.min(delta, 50) / 1000;
    const step = MARQUEE_SPEED_PERCENT_PER_SECOND * clampedSeconds;

    if (direction === "left") {
      let nextX = baseX.get() - step;
      if (nextX <= -50) nextX += 50;
      baseX.set(nextX);
    } else {
      let nextX = baseX.get() + step;
      if (nextX >= 0) nextX -= 50;
      baseX.set(nextX);
    }
  });

  // Duplicate enough times per half so wide screens remain seamless
  const halfSet = [...reviews, ...reviews];

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative w-full overflow-hidden py-2"
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-stretch will-change-transform"
      >
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1 ? true : undefined}
            className="flex shrink-0 items-stretch gap-5 pr-5"
          >
            {halfSet.map((review, itemIndex) => (
              <div
                key={`${copyIndex}-${review.id}-${itemIndex}`}
                className="w-75 shrink-0 sm:w-88"
              >
                <ReviewCard review={review} reducedMotion={reducedMotion} />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Customer reviews section featuring two opposing infinite marquee rows
 * with edge fade masks, pause-on-hover, glass cards, and sequential star fills.
 */
export function Reviews() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      id="reviews"
      size="wide"
      padding="md"
      className="overflow-hidden"
    >
      <SectionHeading
        eyebrow="Customer Stories"
        title="Loved by clean-home lovers."
        align="center"
      />

      {shouldReduceMotion ? (
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {DUMMY_REVIEWS.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              reducedMotion={true}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col gap-5 mask-[linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] lg:mt-14">
          <ReviewMarqueeRow
            reviews={TOP_ROW_REVIEWS}
            direction="left"
            reducedMotion={false}
          />
          <ReviewMarqueeRow
            reviews={BOTTOM_ROW_REVIEWS}
            direction="right"
            reducedMotion={false}
          />
        </div>
      )}
    </Section>
  );
}
