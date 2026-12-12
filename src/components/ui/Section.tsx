import React from "react";
import { cn } from "@/lib/utils";

type SectionElement = "section" | "div" | "article" | "header" | "footer";
type SectionSize = "narrow" | "default" | "wide";
type SectionPadding = "none" | "sm" | "md" | "lg";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: SectionElement;
  size?: SectionSize;
  padding?: SectionPadding;
  containerClassName?: string;
}

const SIZE_CLASSES: Record<SectionSize, string> = {
  narrow: "max-w-4xl",
  default: "max-w-7xl",
  wide: "max-w-[90rem]",
};

const PADDING_CLASSES: Record<SectionPadding, string> = {
  none: "py-0",
  sm: "py-12 sm:py-16 lg:py-20",
  md: "py-20 sm:py-24 lg:py-28",
  lg: "py-24 sm:py-28 lg:py-32",
};

/**
 * Layout wrapper providing consistent vertical rhythm, horizontal breathing room,
 * and centered max-width containment across Vairello sections.
 */
export function Section({
  as: Component = "section",
  size = "default",
  padding = "md",
  className,
  containerClassName,
  children,
  ...rest
}: SectionProps) {
  return (
    <Component
      className={cn("relative w-full", PADDING_CLASSES[padding], className)}
      {...rest}
    >
      <div
        className={cn(
          "mx-auto w-full px-5 sm:px-8 lg:px-12",
          SIZE_CLASSES[size],
          containerClassName
        )}
      >
        {children}
      </div>
    </Component>
  );
}
