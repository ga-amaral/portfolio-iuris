"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated";
  hover?: boolean;
  children: React.ReactNode;
}

export const GlowCard = React.forwardRef<HTMLDivElement, GlowCardProps>(
  ({ className, variant = "default", hover = true, children, ...props }, ref) => {
    const baseStyles =
      "relative rounded-2xl bg-[#14141A] border transition-colors duration-200";

    const variantStyles = {
      default: "border-white/[0.08]",
      elevated: "border-white/[0.12]",
    };

    const hoverStyles = hover
      ? "hover:border-white/25"
      : "";

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], hoverStyles, className)}
        {...props}
      >
        <div className="relative z-10 h-full p-5 sm:p-6 lg:p-8">{children}</div>
      </div>
    );
  }
);

GlowCard.displayName = "GlowCard";
