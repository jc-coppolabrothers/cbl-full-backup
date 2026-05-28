"use client";

import React from "react";
import { motion } from "framer-motion";
import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DivisionCard } from "@/components/home/DivisionCard";
import { DIVISIONS, BRAND } from "@/lib/constants";
import Link from "next/link";

/**
 * COPPOLA BROTHERS LLC — HOMEPAGE
 * Ultra-luxury, cinematic, understated elegance.
 * 
 * References: Kerzner International, Palm Beach ultra-luxury builders, Boll Lustrous.
 * 
 * IMAGE STRATEGY: All hero + background images are high-end Unsplash selections 
 * for prototype only. Replace with actual project photography before launch.
 * See: public/images/placeholders/README.md
 */

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.23, 1.0, 0.32, 1] },
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* =====================================================
          CINEMATIC HERO — The emotional heart of the brand
          ===================================================== */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-8">
        {/* Hero Background — Dramatic, cinematic, quiet luxury */}
        <div className="absolute inset-0 bg-[var(--cb-navy)]">
          {/* High-quality luxury architectural photography (Unsplash) — REPLACE IN PRODUCTION */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-75"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56b773?q=85&w=2400')",
            }}
          />
          {/* Sophisticated dark overlay for text legibility + elegant mood */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(#fff_0.5px,transparent_1px)] bg-[length:4px_4px] opacity-[0.035]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/30 px-5 py-1 text-xs tracking-[3px] text-white/80">
              PALM BEACH  •  FLORIDA  •  GLOBAL
            </div>
          </div>

          <h1 className="font-serif text-[64px] md:text-[78px] lg:text-[92px] leading-[0.92] tracking-[-3.8px] mb-6 text-balance">
            Understated.<br />Exceptional.<br />Timeless.
          </h1>

          <p className="max-w-lg mx-auto text-xl md:text-2xl text-white/90 tracking-[-0.2px] mb-10">
            {BRAND.tagline}
          </p>

          {/* Primary CTAs — Direct access to the three pillars */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ElegantButton href="#divisions" variant="gold" className="text-sm">
              Explore Our Divisions
            </ElegantButton>
            <ElegantButton href="/contact" variant="outline" className="border-white/70 text-white hover:bg-white hover:text-[var(--cb-navy)]">
              Speak With Our Team
            </ElegantButton>
          </div>

          <div className="mt-16 text-[10px] tracking-[3px] text-white/50">
            SCROLL TO BEGIN
          </div>
        </div>

        {/* Subtle bottom gradient for seamless transition */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--cb-rich-cream)] to-transparent" />
      </section>

      {/* =====================================================
          TRUST / POSITIONING STATEMENT
          ===================================================== */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-20 text-center">
        <p className="text-[17px] md:text-[19px] leading-tight tracking-[-0.25px] text-[var(--cb-text-primary)]">
          Coppola Brothers delivers transformative construction management, 
          disaster recovery, and ultra-luxury development for the world’s most discerning clients.
          <span className="block mt-3 text-[var(--cb-text-muted)]">Quiet luxury. Uncompromising standards. Remarkable outcomes.</span>
        </p>
      </section>

      {/* =====================================================
          THREE CORE DIVISIONS — THE HERO MOMENT
          Prominently featured exactly as requested.
          ===================================================== */}
      <section id="divisions" className="max-w-7xl mx-auto px-6 pb-24">
        <SectionHeading
          eyebrow="Three Pillars of Excellence"
          title="The Work We Do"
          description="Each division operates with the same obsessive attention to detail and commitment to understated elegance."
          align="center"
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DIVISIONS.map((division, index) => (
            <motion.div
              key={division.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <DivisionCard division={division} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          THE COPPOLA APPROACH — Quiet confidence
          ===================================================== */}
      <section className="bg-[var(--cb-navy)] text-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12 items-center">
            <div>
              <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-3">OUR PHILOSOPHY</div>
              <h3 className="font-serif text-white text-5xl tracking-[-1.5px] leading-none">We solve the impossible elegantly.</h3>
            </div>
            <div className="text-white/80 text-[15px] leading-relaxed max-w-md">
              Whether stepping into a project that has gone catastrophically wrong, 
              executing a multi-year historic restoration, or delivering a branded residence 
              on an untouched coastline — our process is the same: obsessive listening, 
              surgical precision, and an unwavering commitment to the outcome you deserve.
            </div>
          </div>

          {/* Four elegant pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-12 border-t border-white/15">
            {[
              { num: "01", title: "Listen Intently", desc: "We begin every engagement by understanding the full story — especially the difficult chapters." },
              { num: "02", title: "Stabilize & Elevate", desc: "We bring immediate order, then transform the situation into something far greater than originally imagined." },
              { num: "03", title: "Execute Flawlessly", desc: "World-class trades. Rare materials. Zero shortcuts. Every detail is considered and reconsidered." },
              { num: "04", title: "Disappear Gracefully", desc: "The finished project feels inevitable. You should never have to think about how it came to be." },
            ].map((pillar, i) => (
              <div key={i} className="group">
                <div className="font-mono text-[var(--cb-gold)] text-sm tracking-widest mb-3">{pillar.num}</div>
                <div className="font-serif text-2xl tracking-tight text-white mb-3 group-hover:text-[var(--cb-gold)] transition-colors">{pillar.title}</div>
                <p className="text-sm leading-relaxed text-white/70">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TRUST BAR — Quiet credibility
          ===================================================== */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-b border-[#EDE8E0]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 text-center">
          {[
            { stat: "18", label: "Years of Quiet Excellence" },
            { stat: "120+", label: "Transformed Properties" },
            { stat: "9", label: "Countries" },
            { stat: "100%", label: "Client Retention" },
          ].map((item, index) => (
            <div key={index}>
              <div className="font-serif text-6xl tracking-[-1.5px] text-[var(--cb-navy)]">{item.stat}</div>
              <div className="mt-2 text-sm tracking-widest text-[var(--cb-text-muted)]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          GALLERY TEASER + FINAL CTA
          ===================================================== */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <SectionHeading
            eyebrow="Selected Work"
            title="A Legacy of Refinement"
            className="mb-0"
          />
          <Link 
            href="/gallery" 
            className="text-sm tracking-widest text-[var(--cb-navy)] hover:text-[var(--cb-gold)] flex items-center gap-2 group"
          >
            VIEW THE COMPLETE GALLERY 
            <span className="transition group-hover:translate-x-0.5">→</span>
          </Link>
        </div>

        {/* Elegant image grid teaser (prototype images — replace) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200",
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200",
          ].map((url, i) => (
            <div key={i} className="group relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-900">
              <img 
                src={url} 
                alt="Coppola Brothers project" 
                className="cinematic-img absolute inset-0 w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40" />
            </div>
          ))}
        </div>

        {/* Final powerful CTA */}
        <div className="mt-16 text-center border-t border-[#EDE8E0] pt-14">
          <p className="text-[var(--cb-text-muted)] text-sm tracking-[2px] mb-4">YOUR PROJECT DESERVES THIS LEVEL OF CARE</p>
          <h3 className="font-serif text-4xl tracking-[-1px] mb-6">Let’s begin a conversation.</h3>
          <ElegantButton href="/contact" className="mx-auto">Schedule a Private Consultation</ElegantButton>
        </div>
      </section>
    </div>
  );
}
