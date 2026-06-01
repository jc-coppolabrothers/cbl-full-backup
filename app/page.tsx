"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ElegantButton } from "@/components/common/ElegantButton";
import { DivisionCard } from "@/components/home/DivisionCard";
import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import { DIVISIONS, LICENSES } from "@/lib/constants";
import Link from "next/link";

/**
 * COPPOLA BROTHERS LLC — HOMEPAGE
 * 
 * Cinematic long-scroll experience inspired by:
 * - Hilton LXR (lxrhotels.com)
 * - Rosewood Hotels (rosewoodhotels.com)
 * - Six Senses (sixsenses.com)
 * 
 * Full-screen image montage hero with elegant Ken Burns transitions,
 * followed by generous, quiet luxury content sections.
 */

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* =====================================================
          CINEMATIC IMAGE MONTAGE HERO
          Hilton LXR / Rosewood / Six Senses level of quiet luxury
          ===================================================== */}
      <HeroVideoMontage />

      {/* =====================================================
          QUIET POSITIONING
          ===================================================== */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
        <p className="text-[17px] md:text-[19px] leading-tight tracking-[-0.25px] text-[var(--cb-text-primary)]">
          Coppola Brothers delivers transformative construction management, 
          resolution for complex projects, and ultra-luxury development for the world’s most discerning clients.
          <span className="block mt-3 text-[var(--cb-text-muted)]">Quiet luxury. Uncompromising standards. Enduring outcomes.</span>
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
              Whether guiding a project through significant complexity, 
              executing a multi-year historic restoration, or delivering a branded residence 
              on an exclusive coastline — our process remains the same: deep listening, 
              surgical precision, and an unwavering commitment to the outcome.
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
          TRUST & LEGACY — Licenses, Testimonials, and Proven Excellence
          Drawn from current live site + elevated to ultra-luxury presentation
          ===================================================== */}
      <section className="bg-white border-y border-[#EDE8E0] py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Licenses — Prominent and professional (from coppolabrothersllc.com) */}
          <div className="text-center mb-14">
            <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3">Licensed &amp; Accredited</div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm md:text-[15px] tracking-wide text-[var(--cb-text-muted)]">
              {LICENSES.map((license, i) => (
                <span key={i}>{license}</span>
              ))}
            </div>
          </div>

          {/* Curated Testimonials — Professional, neutral tone */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {[
              {
                quote: "When you live in one state and own property in another, how do you find a trusted contractor? We have used Coppola Brothers for years in New Jersey and Florida. Frank and his team managed everything with complete professionalism. No surprises, no monetary issues, and the work is exceptional. I will always recommend them because they have earned our trust.",
                name: "Sue Nordstrom",
                context: "Florida & New Jersey Properties",
              },
              {
                quote: "I hired Coppola Brothers to finish a commercial construction project for a spa. The original contractor had created major problems with cost overruns and missed deadlines. Coppola Brothers stepped in, organized the entire process, delivered top-notch quality, and acted as true partners. Those types of relationships are rare.",
                name: "Ken Kaplan",
                context: "Quantum Wellness, New Jersey",
              },
              {
                quote: "Frank was proactive and honest during planning and instrumental in helping us meet a tight budget and even tighter timeline on our brewery. The team is filled with professionals who do their job exceptionally well under pressure. I cannot overstate what a pleasure it was to work with them from day one to opening day.",
                name: "Jeff Donlon",
                context: "Sunken Silo Brew Works",
              },
              {
                quote: "As an architect who has worked with Frank Coppola on multiple projects, I have found that he genuinely cares about his clients. His passion is apparent through the service and product he and his team provide, as well as the personal attention given to every aspect from beginning to completion.",
                name: "Kenneth Fox, AIA",
                context: "Fox Architectural Design",
              },
            ].map((t, i) => (
              <div key={i} className="border border-[#EDE8E0] bg-[var(--cb-rich-cream)] p-9 rounded-2xl">
                <p className="text-[15px] leading-relaxed text-[var(--cb-text-primary)] tracking-[-0.1px] mb-6">“{t.quote}”</p>
                <div>
                  <div className="font-medium tracking-tight">{t.name}</div>
                  <div className="text-sm text-[var(--cb-text-muted)]">{t.context}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Key Stats — understated and elegant */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 text-center border-t border-[#EDE8E0] pt-12">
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

        {/* Final understated CTA */}
        <div className="mt-16 text-center border-t border-[#EDE8E0] pt-14">
          <p className="text-[var(--cb-text-muted)] text-sm tracking-[2px] mb-4">WE ARE SELECTIVE. WE ARE DISCREET.</p>
          <h3 className="font-serif text-4xl tracking-[-1px] mb-6">Let’s begin a conversation.</h3>
          <ElegantButton href="/contact" className="mx-auto">Schedule a Private Consultation</ElegantButton>
        </div>
      </section>
    </div>
  );
}
