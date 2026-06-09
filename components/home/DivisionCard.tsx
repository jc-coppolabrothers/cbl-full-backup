"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Division } from "@/lib/constants"; // Type is exported from constants.ts

interface DivisionCardProps {
  division: Division;
  className?: string;
  featured?: boolean;
}

/**
 * Cinematic division spotlight card.
 * Used on homepage and can be reused.
 * The visual weight and interaction feel expensive.
 */
export function DivisionCard({ division, className, featured = false }: DivisionCardProps) {
  return (
    <Link 
      href={division.href} 
      className={cn(
        "group luxury-card block overflow-hidden rounded-2xl h-full flex flex-col",
        featured && "md:col-span-2 lg:col-span-1",
        className
      )}
    >
      {/* Visual Top — Currently elegant gradient + accent. Will be replaced with real photography */}
      <div 
        className="relative h-[220px] flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(145deg, ${division.accent}15, #111 65%)` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(#fff_0.6px,transparent_1px)] bg-[length:5px_5px] opacity-[0.035]" />
        
        {/* Subtle logo watermark treatment */}
        <div className="relative z-10 text-center">
          <div 
            className="mx-auto mb-4 h-11 w-11 rounded-full flex items-center justify-center border"
            style={{ borderColor: `${division.accent}55`, color: division.accent }}
          >
            <ArrowRight className="w-5 h-5" />
          </div>
          <div className="text-[10px] tracking-[3px] text-white/70 uppercase font-medium">
            {division.shortTitle}
          </div>
        </div>
      </div>

      <div className="p-7 flex flex-col flex-1">
        <div>
          <div className="cinzel-heading text-2xl tracking-[-0.4px] text-[var(--cb-navy)]">
            {division.title}
          </div>
          <div className="mt-1 text-[var(--cb-gold)] text-sm tracking-wide">
            {division.subtitle}
          </div>
        </div>

        <p className="mt-5 text-[14.5px] leading-relaxed text-[var(--cb-text-muted)] flex-1">
          {division.description}
        </p>

        <div className="mt-6 flex items-center text-sm font-medium tracking-widest text-[var(--cb-navy)] group-hover:text-[var(--cb-gold)] transition-colors">
          EXPLORE THIS DIVISION
          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
