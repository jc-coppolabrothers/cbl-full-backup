"use client";

import React, { useState } from "react";

/**
 * Elegant Before/After comparison component.
 * For Legacy Resolution — refined, accountable storytelling for complex projects.
 * 
 * FUTURE: Replace static images with real project photography.
 * Consider adding a draggable slider for even more impact (framer-motion).
 */
const comparisons = [
  {
    before: "https://images.unsplash.com/photo-1501183638710-8438d3a1a83a?q=80&w=1200",
    after: "https://images.unsplash.com/photo-1600585154340-be6161a56b773?q=85&w=1200",
    title: "Waterfront Estate — West Palm Beach",
    story: "Complete structural failure after catastrophic contractor abandonment. We stabilized, redesigned and delivered a timeless sanctuary in 14 months.",
  },
  {
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200",
    after: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200",
    title: "Historic Mediterranean Revival",
    story: "Botched 1990s renovation left the home structurally compromised and aesthetically confused. Full historic restoration with modern luxury interiors.",
  },
];

export function BeforeAfterGallery() {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="flex gap-3 mb-6">
        {comparisons.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={`px-5 py-2 text-xs tracking-widest transition-all rounded-full border ${active === idx 
              ? "bg-[var(--cb-navy)] text-white border-[var(--cb-navy)]" 
              : "border-[#D9D3C8] hover:border-[var(--cb-navy)]"}`}
          >
            CASE {idx + 1}
          </button>
        ))}
      </div>

      <div className="before-after-container aspect-[16/9] md:aspect-[21/9] relative">
        {/* After (always visible base) */}
        <img 
          src={comparisons[active].after} 
          alt="After" 
          className="absolute inset-0 w-full h-full object-cover" 
        />

        {/* Before (revealed on hover or with future slider) */}
        <div className="absolute inset-0 w-1/2 overflow-hidden border-r-4 border-white/90">
          <img 
            src={comparisons[active].before} 
            alt="Before" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="before-after-label left-6">BEFORE</div>
        </div>

        <div className="before-after-label right-6">AFTER</div>

        {/* Story overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/80 to-transparent p-8 md:p-10 text-white">
          <div className="max-w-3xl">
            <div className="uppercase text-xs tracking-[2.5px] text-[var(--cb-gold)] mb-2">TRANSFORMATION</div>
            <div className="cinzel-heading text-3xl tracking-tight mb-3">{comparisons[active].title}</div>
            <p className="text-white/90 max-w-2xl text-[15px] leading-relaxed">{comparisons[active].story}</p>
          </div>
        </div>
      </div>

      <p className="text-xs text-center text-[var(--cb-text-muted)] mt-3 tracking-widest">HOVER OR DRAG TO COMPARE (PROTOTYPE — FULL INTERACTIVE SLIDER COMING)</p>
    </div>
  );
}
