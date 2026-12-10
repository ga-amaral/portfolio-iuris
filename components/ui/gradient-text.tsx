"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  from?: string;
  to?: string;
  via?: string;
}

export const GradientText = React.forwardRef<HTMLSpanElement, GradientTextProps>(
  ({ children, className, from = "var(--color-purple)", to = "var(--color-blue)", via, ...props }, ref) => {
    // Visual enxuto: cor única de destaque (sem degradê). Props de degradê mantidas por compatibilidade.
    void from; void to; void via;

    return (
      <span
        ref={ref}
        className={cn("inline text-purple-400", className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

GradientText.displayName = "GradientText";