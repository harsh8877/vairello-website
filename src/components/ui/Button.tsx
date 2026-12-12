"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magneticStrength?: number;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<HTMLMotionProps<"button">, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseButtonProps &
  Omit<HTMLMotionProps<"a">, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-700 text-white border border-brand-700 shadow-[0_12px_30px_-10px_rgba(15,67,128,0.45)] hover:bg-brand-900 hover:border-brand-900 hover:shadow-[0_18px_38px_-10px_rgba(10,46,92,0.5)]",
  secondary:
    "bg-white/80 backdrop-blur-md text-brand-700 border-[1.5px] border-brand-700/25 shadow-[0_10px_28px_-12px_rgba(15,67,128,0.16)] hover:border-brand-500 hover:bg-brand-50/90 hover:text-brand-900",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm sm:text-base",
  lg: "px-9 py-4 text-base",
};

const SHINE_CLASSES: Record<ButtonVariant, string> = {
  primary: "via-white/35",
  secondary: "via-brand-200/60",
};

/**
 * Reusable Vairello CTA button with primary/secondary variants,
 * magnetic hover pull, and diagonal shine sweep powered by Motion.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    magneticStrength,
    className,
    children,
    ...rest
  } = props;

  const resolvedMagneticStrength =
    magneticStrength ?? (variant === "primary" ? 0.28 : 0.18);

  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.45 });

  const handleMouseMove = (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    if (shouldReduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    const maxPull = variant === "primary" ? 12 : 9;
    const nextX = Math.max(
      -maxPull,
      Math.min(maxPull, offsetX * resolvedMagneticStrength)
    );
    const nextY = Math.max(
      -maxPull,
      Math.min(maxPull, offsetY * resolvedMagneticStrength)
    );

    rawX.set(nextX);
    rawY.set(nextY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const sharedClassName = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-heading font-semibold tracking-tight transition-colors duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ x: "-140%", opacity: 0 }}
          animate={
            isHovered
              ? { x: "220%", opacity: [0, 0.85, 0] }
              : { x: "-140%", opacity: 0 }
          }
          transition={
            isHovered
              ? { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent to-transparent",
            SHINE_CLASSES[variant]
          )}
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </>
  );

  const motionStyle = shouldReduceMotion
    ? undefined
    : { x: springX, y: springY };

  const tapAnimation = shouldReduceMotion ? undefined : { scale: 0.98 };

  if ("href" in rest && typeof rest.href === "string") {
    const {
      href,
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
      rel,
      target,
      ...anchorProps
    } = rest as ButtonAsAnchor;

    const safeRel =
      target === "_blank" && !rel ? "noopener noreferrer" : rel;

    return (
      <motion.a
        href={href}
        target={target}
        rel={safeRel}
        style={motionStyle}
        whileTap={tapAnimation}
        onMouseMove={(e) => {
          handleMouseMove(e);
          onMouseMove?.(e);
        }}
        onMouseEnter={(e) => {
          handleMouseEnter();
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          handleMouseLeave();
          onMouseLeave?.(e);
        }}
        className={sharedClassName}
        {...anchorProps}
      >
        {content}
      </motion.a>
    );
  }

  const {
    type = "button",
    onMouseMove,
    onMouseEnter,
    onMouseLeave,
    ...buttonProps
  } = rest as ButtonAsButton;

  return (
    <motion.button
      type={type}
      style={motionStyle}
      whileTap={tapAnimation}
      onMouseMove={(e) => {
        handleMouseMove(e);
        onMouseMove?.(e);
      }}
      onMouseEnter={(e) => {
        handleMouseEnter();
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        handleMouseLeave();
        onMouseLeave?.(e);
      }}
      className={sharedClassName}
      {...buttonProps}
    >
      {content}
    </motion.button>
  );
}
