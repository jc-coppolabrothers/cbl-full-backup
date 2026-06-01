"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW 02 — LIGHT & LINEAGE
 * Warm, textured, heritage-focused.
 * Soft golden light, intimate scale, strong emphasis on craft and time.
 */

export default function Preview2() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      <div className="max-w-3xl mx-auto px-6 pt-16 pb-20">
        <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-4">TWO DECADES OF STEWARDSHIP</div>
        <h1 className="font-serif text-6xl tracking-[-2.6px] leading-none">We build what lasts.<br />And we protect what matters.</h1>
      </div>

      {/* Warm Hero Image */}
      <div className="relative w-full aspect-[16/10] overflow-hidden">
        <img src="/images/previews/14.jpg" alt="Warm textured luxury interior" className="w-full h-full object-cover" />
        {/* Replace with Grok Imagine image: Warm textured luxury historic home interior with soft natural light, aged wood beams, linen upholstery, extremely calm and inviting, Rosewood aesthetic */}
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-12 gap-x-12">
          <div className="md:col-span-5">
            <div className="sticky top-24">
              <div className="text-[10px] tracking-[2.5px] text-[var(--cb-gold)] mb-2">LEGACY RESOLUTION</div>
              <h3 className="font-serif text-4xl tracking-tight">When others walk away,<br />we arrive.</h3>
            </div>
          </div>
          <div className="md:col-span-7 text-[var(--cb-text-muted)] text-[15px] leading-relaxed mt-8 md:mt-0">
            <p className="mb-6">Our Legacy Resolution practice exists for the projects others cannot or will not finish. We bring order to complexity with the same care we bring to new ground-up work.</p>
            <p>We have restored historic estates after years of failed attempts. We have completed commercial renovations that were abandoned mid-construction. The work is never loud. The results always are.</p>
          </div>
        </div>
      </div>

      {/* Featured Projects with warm treatment */}
      <div className="bg-white py-16 border-y border-[#EDE8E0]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-xs tracking-[2.5px] text-[var(--cb-gold)] mb-2">SELECTED TRANSFORMATIONS</div>
          <h2 className="font-serif text-5xl tracking-[-1.5px] mb-12">Work that earned its place.</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="aspect-video rounded-2xl overflow-hidden mb-5 bg-zinc-900">
                <img src="/images/previews/3.jpg" alt="Historic renovation" className="w-full h-full object-cover" />
              </div>
              <div className="font-serif text-2xl tracking-tight">2023 Award of Excellence<br />Best Historic Renovation</div>
              <p className="text-sm text-[var(--cb-text-muted)] mt-2">A compromised 19th-century estate returned to quiet grandeur.</p>
            </div>
            <div>
              <div className="aspect-video rounded-2xl overflow-hidden mb-5 bg-zinc-900">
                <img src="/images/previews/2.jpg" alt="Luxury interior" className="w-full h-full object-cover" />
              </div>
              <div className="font-serif text-2xl tracking-tight">2020 Gold Prism Award<br />Overall Renovation</div>
              <p className="text-sm text-[var(--cb-text-muted)] mt-2">A complete reimagining delivered with patience and precision.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Meet the Team - Warm circular treatment */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-2">THE PEOPLE BEHIND THE STANDARD</div>
          <h2 className="font-serif text-5xl tracking-[-1.8px]">A family of professionals.<br />A standard of care.</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Frank R. Coppola, III", title: "Founder", img: "/images/previews/4.jpg" },
            { name: "Paul Cronin", title: "Partner & CFO", img: "/images/previews/7.jpg" },
            { name: "Gregory Stouffer", title: "Director, Capital Markets", img: "/images/previews/8.jpg" },
            { name: "Kan K. Devnani", title: "CTO", img: "/images/previews/11.jpg" },
          ].map((p, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-5 h-40 w-40 rounded-full overflow-hidden border border-[#EDE8E0] bg-zinc-100">
                <img src={p.img} alt={p.name} className="h-full w-full object-cover" />
                {/* Replace with Grok Imagine image: Professional executive headshot, calm authoritative presence, high-end luxury brand portrait, soft natural light, square format */}
              </div>
              <div className="font-serif text-xl tracking-tight">{p.name}</div>
              <div className="text-xs tracking-[2px] text-[var(--cb-gold)] mt-1">{p.title}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Awards + Testimonial */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="text-[10px] tracking-[2.5px] text-[var(--cb-gold)] mb-3">RECOGNITION &amp; TRUST</div>
          <p className="text-[15px] text-[var(--cb-text-muted)] mb-10">
            Awards of Excellence • Prism Awards • Florida Master Builder • Leadership roles with the Florida Home Builders Association
          </p>

          <blockquote className="text-[16px] leading-snug tracking-[-0.1px] text-[var(--cb-text-primary)]">
            “Coppola Brothers made sure that our New Jersey home would sell for top dollar… I will always recommend them because they have earned my trust.”
          </blockquote>
          <div className="mt-4 text-sm text-[var(--cb-text-muted)]">— Sue Nordstrom</div>
        </div>
      </div>

      <PreviewNote version={2} />
    </div>
  );
}
