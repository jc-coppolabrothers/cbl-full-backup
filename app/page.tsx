"use client";

import React from "react";
import Link from "next/link";
import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";

/**
 * COPPOLA BROTHERS LLC — HOMEPAGE
 * 
 * Hero + tagline + three division sections + Excellence in Practice kept exactly.
 * "The Standard We Keep" (leadership) moved to /about (Meet the Team).
 * "Our Reputation" now serves as the central page for projects, awards, certifications, and partnerships (replaces old /gallery).
 * Begin the Conversation CTA kept at bottom.
 * Serene, quiet, understated elegant tone.
 */

export default function Home() {
  return (
    <div className="overflow-hidden">
      <HeroVideoMontage />

      {/* Main Tagline (right below hero) */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-20 text-center">
        <h1 className="font-serif text-[56px] md:text-[68px] leading-[0.96] tracking-[-3.2px] text-balance">
          Creating places and projects worth protecting for generations.
        </h1>
      </div>

      {/* Section 1 – Construction Management (visual styling/layout treatment originally used for Owner's Representation: full-bleed image with dark overlay for white centered text) */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/landing/construction-management/hero.jpg" alt="Restored historic estate" className="w-full h-full object-cover" />
          {/* TODO: Place your own image for the Construction Management section on the landing page here:
             public/images/landing/construction-management/hero.jpg

             Guidance: Elegant restored historic mansion in soft morning mist, refined stone and wood details, lush gardens, timeless and serene, Kerzner-inspired, no people.
             See public/images/landing/construction-management/README.md for full specs and instructions.

             (Ultra-Luxury Development landing image left exactly as-is per request.) */}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />
        <div className="relative max-w-3xl mx-auto px-6 py-24 md:py-32 text-white text-center">
          <div className="uppercase tracking-[4px] text-xs mb-4 opacity-95">CONSTRUCTION MANAGEMENT</div>
          <h2 className="font-serif text-5xl md:text-6xl tracking-[-2.2px] mb-6 drop-shadow">Experience and action that protects value.</h2>
          <p className="text-xl max-w-md mx-auto mb-10 opacity-95 drop-shadow">
            We bring decades of hands-on construction expertise and disciplined project oversight to complex, high-end renovations and historic preservation work. Every decision is guided by a clear understanding of what drives long-term value from material quality and execution standards to schedule and cost integrity. The result is work that holds up, both in performance and in reputation.
          </p>
          <Link 
            href="/construction-management" 
            className="inline-flex items-center justify-center rounded-full border border-white/70 px-8 py-3 text-sm tracking-[2px] hover:bg-white hover:text-[var(--cb-navy)] transition-colors"
          >
            EXPLORE CONSTRUCTION MANAGEMENT
          </Link>
        </div>
      </div>

      {/* Section 2 – Ultra Luxury Development (visual styling/layout treatment originally used for Construction Management: two-column grid with text on left and image on right) */}
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid md:grid-cols-2 gap-x-16 items-center">
        <div>
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-4">ULTRA LUXURY DEVELOPMENT</div>
          <h2 className="font-serif text-5xl tracking-[-2px] mb-6 leading-none">Understated Elegance</h2>
          <p className="text-[var(--cb-text-muted)] text-lg mb-8 max-w-md">
            We partner with the world’s most respected hospitality operators to create the next generation of branded resorts, exclusive villas, and integrated communities. Every decision is measured against lasting value for owners, investors, and the places we build. We create destinations that feel inevitable rather than imposed.
          </p>
          <Link 
            href="/ultra-luxury-development" 
            className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors"
          >
            DISCOVER ULTRA-LUXURY DEVELOPMENT
          </Link>
        </div>
        <div className="mt-10 md:mt-0 aspect-[16/10] rounded-2xl overflow-hidden">
          <img src="/images/kerzner-previews/23.jpg" alt="Refined luxury interior" className="w-full h-full object-cover" />
          {/* Replace with Grok Imagine image: Luxurious minimalist interior with natural materials and soft dawn light, serene and refined, Kerzner-level hospitality design, no people */}
        </div>
      </div>

      {/* Section 3 – Owner's Representation (full-width navy background with centered white text) */}
      <div className="relative w-full overflow-hidden bg-[var(--cb-navy)] text-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[4px] text-xs mb-4 opacity-70">OWNER'S REPRESENTATION</div>
          <h2 className="font-serif text-5xl md:text-6xl tracking-[-2.4px] mb-6">We step in when projects lose direction.</h2>
          <p className="max-w-lg mx-auto text-xl opacity-80 mb-10">
            Bringing clarity, authority, and the expertise needed to restore momentum and protect value. We act as a trusted advisor for owners facing complex situations.
          </p>
          <Link 
            href="/owners-representation" 
            className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3 text-sm tracking-[2px] hover:bg-white hover:text-black transition-colors"
          >
            EXPLORE OWNER'S REPRESENTATION
          </Link>
        </div>
      </div>

      {/* Section 4 – Featured / Award-Winning Projects */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-3">EXCELLENCE IN PRACTICE</div>
          <h2 className="font-serif text-5xl tracking-[-1.8px]">Our standard carried through every project.</h2>
          <p className="text-[var(--cb-text-muted)] mt-4 max-w-md mx-auto">We approach every project with the same standard of care and execution, whether it is a historic restoration, a complex renovation, or new construction. The work we deliver reflects a consistent commitment to quality, integrity, and long-term value across all divisions.</p>
          <p className="text-[var(--cb-text-muted)] mt-4 max-w-md mx-auto">Explore our full body of projects, awards, certifications, and partnerships.</p>
        </div>
        <div className="text-center mt-10">
          <Link 
            href="/our-reputation" 
            className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors"
          >
            EXPLORE OUR REPUTATION
          </Link>
        </div>
      </div>

      {/* Begin the Conversation (Contact CTA) */}
      <div className="bg-white py-16 border-y border-[#EDE8E0]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-4">Begin the Conversation</div>
          <h2 className="font-serif text-4xl tracking-[-1.2px] mb-6">Every conversation begins with trust.</h2>
          <p className="text-[var(--cb-text-muted)] text-lg mb-8">
            Every meaningful engagement begins with a private conversation. We approach each discussion with the same level of care and professionalism that defines our work, creating space to understand the full scope of what matters most.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors">
            SCHEDULE A PRIVATE CONSULTATION
          </Link>
        </div>
      </div>

    </div>
  );
}
