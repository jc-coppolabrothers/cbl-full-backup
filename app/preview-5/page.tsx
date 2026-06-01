"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW 05 — ECHOES & EVIDENCE
 * Gallery-like, museological, heritage focused.
 * Refined presentation of awards, lineage, and quiet proof.
 */

export default function Preview5() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      <div className="max-w-2xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="text-[10px] tracking-[3.5px] text-[var(--cb-gold)] mb-4">A RECORD OF QUIET PROOF</div>
        <h1 className="font-serif text-6xl tracking-[-2.4px]">Excellence that does not need to announce itself.</h1>
      </div>

      {/* Featured Projects as refined gallery */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { year: "2023", award: "Award of Excellence — Best Historic Renovation", img: "/images/previews/3.jpg" },
            { year: "2022", award: "Award of Excellence — Best Commercial Renovation", img: "/images/previews/2.jpg" },
            { year: "2020", award: "Gold Prism Award — Overall Renovation", img: "/images/previews/12.jpg" },
            { year: "2020", award: "Silver Prism Award — Dream Kitchen", img: "/images/previews/14.jpg" },
          ].map((p, i) => (
            <div key={i} className="border border-[#EDE8E0] bg-white rounded-2xl overflow-hidden">
              <div className="aspect-video relative">
                <img src={p.img} alt={p.award} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <div className="text-xs tracking-[2px] text-[var(--cb-gold)]">{p.year}</div>
                <div className="font-serif text-2xl tracking-tight mt-1">{p.award}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team - Refined List Style */}
      <div className="border-y border-[#EDE8E0] py-14">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-8">THE GUARDIANS OF THE STANDARD</div>
          
          <div className="space-y-8">
            {[
              { name: "Frank R. Coppola, III", title: "Founder" },
              { name: "Paul Cronin", title: "Partner & CFO" },
              { name: "Al Zichella", title: "Director, Offshore Development" },
              { name: "Kan K. Devnani", title: "CTO" },
              { name: "Gregory Stouffer", title: "Director, Capital Markets" },
            ].map((p, i) => (
              <div key={i} className="flex justify-between border-b border-[#EDE8E0] pb-4">
                <div className="font-serif text-2xl tracking-tight">{p.name}</div>
                <div className="text-[var(--cb-gold)] tracking-[1px] text-sm self-end">{p.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Consolidated Awards & Certifications */}
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-4">LINEAGE &amp; CERTIFICATION</div>
        <p className="text-[var(--cb-text-muted)] leading-relaxed">
          Florida Certified Building Contractor • New Jersey HIC • North Carolina Licensed GC • Florida Master Builder<br /><br />
          Multiple Awards of Excellence, Metropolitan Builders &amp; Contractors Association of New Jersey • Prism Award recipients • Leadership roles across the Florida Home Builders Association
        </p>
      </div>

      <div className="max-w-lg mx-auto px-6 pb-20 text-center">
        <p className="text-[15px] text-[var(--cb-text-muted)]">“Coppola Brothers stepped in, organized the entire process, delivered top-notch quality, and acted as true partners.”</p>
        <div className="mt-4 text-sm text-[var(--cb-text-muted)]">— Ken Kaplan</div>
      </div>

      <PreviewNote version={5} />
    </div>
  );
}
