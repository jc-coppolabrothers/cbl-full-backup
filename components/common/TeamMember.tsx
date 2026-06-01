import React from "react";
import { cn } from "@/lib/utils";

interface TeamMemberProps {
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
  className?: string;
}

export function TeamMember({ name, title, bio, imageUrl, className }: TeamMemberProps) {
  return (
    <div className={cn("group text-center", className)}>
      {/* Circular Headshot Placeholder — Refined luxury style */}
      <div className="relative mx-auto mb-6 h-32 w-32 overflow-hidden rounded-full border border-[#EDE8E0] bg-[var(--cb-surface-2)] transition-all duration-300 group-hover:border-[var(--cb-gold)] sm:h-36 sm:w-36">
        <img
          src={imageUrl}
          alt={`Professional portrait placeholder for ${name}`}
          className="h-full w-full object-cover grayscale-[0.15] transition-all duration-500 group-hover:grayscale-0"
        />
        {/* Subtle inner ring for extra refinement */}
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/40" />
      </div>

      <div className="font-serif text-xl tracking-[-0.4px] text-[var(--cb-text-primary)]">
        {name}
      </div>
      <div className="mt-1 text-[10px] font-medium uppercase tracking-[2.5px] text-[var(--cb-gold)]">
        {title}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[var(--cb-text-muted)]">
        {bio}
      </p>
    </div>
  );
}
