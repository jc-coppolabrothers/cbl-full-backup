"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "icon" | "logo";
  className?: string;
  showText?: boolean;
}

/**
 * Coppola Brothers LLC Logo
 * Uses the exact provided assets with elegant fallbacks.
 * 
 * FUTURE: When you have final SVG versions, replace the <img> with inline SVG
 * for perfect crispness and ability to recolor on the fly.
 */
export function Logo({ variant = "full", className, showText = true }: LogoProps) {
  const iconSrc = "/logos/coppola-sawblade.png";
  const fullLogoSrc = "/logos/coppola-brothers-logo.png";

  // Full logo image (preferred for header)
  if (variant === "logo") {
    return (
      <Link href="/" className={cn("block", className)}>
        <img
          src={fullLogoSrc}
          alt="Coppola Brothers"
          className="h-16 w-auto object-contain"
          width={256}
          height={64}
        />
      </Link>
    );
  }

  if (variant === "icon") {
    return (
      <Link href="/" className={cn("block", className)}>
        <img
          src={iconSrc}
          alt="Coppola Brothers Saw Blade Icon"
          className="h-16 w-16 object-contain"
          width={64}
          height={64}
        />
      </Link>
    );
  }

  // Default: sawblade + text (can be used in footer or elsewhere)
  return (
    <Link href="/" className={cn("flex items-center gap-3 group", className)}>
      <div className="flex items-center justify-center">
        <img
          src={iconSrc}
          alt="Coppola Brothers"
          className="h-8 w-8 object-contain transition-transform group-hover:scale-[1.02]"
          width={32}
          height={32}
        />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-serif text-[21px] tracking-[-0.5px] text-[var(--cb-navy)]">
            COPPOLA
          </span>
          <span className="font-serif text-[21px] tracking-[-0.5px] text-[var(--cb-navy)] -mt-1">
            BROTHERS
          </span>
          <span className="text-[9px] font-medium tracking-[2.5px] text-[var(--cb-text-muted)] mt-0.5">
            EST  •  FLORIDA
          </span>
        </div>
      )}
    </Link>
  );
}
