import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Consistent elegant section header used site-wide.
 * Uses Cinzel for the main title (h2 level per typography system).
 * Kerzner-inspired: Generous, quiet, confident.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3">
          {eyebrow}
        </div>
      )}
      <h2 className="cinzel-heading text-balance">{title}</h2>
      {description && (
        <p className="mt-4 text-[var(--cb-text-muted)] max-w-2xl text-[15px] leading-relaxed tracking-[-0.1px] mx-auto">
          {description}
        </p>
      )}
      <div className={cn("mt-6 section-divider w-12", align === "center" && "mx-auto")} />
    </div>
  );
}
