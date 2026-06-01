"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW 04 — MASTERY IN SILENCE
 * Rich materials, craft-focused, layered imagery.
 * Deep emotional resonance and respect for invisible expertise.
 */

export default function Preview4() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      <div className="max-w-3xl mx-auto px-6 pt-16 pb-14">
        <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-3">THE INVISIBLE STANDARD</div>
        <h1 className="font-serif text-6xl tracking-[-2.5px] leading-none">The best work<br />disappears into<br />the life it creates.</h1>
      </div>

      {/* Rich Layered Image */}
      <div className="w-full aspect-[16/9] overflow-hidden">
        <img src="/images/previews/16.jpg" alt="Rich layered luxury interior" className="w-full h-full object-cover" />
        {/* Replace with Grok Imagine image: Rich layered luxury interior with beautiful natural materials, soft dramatic light, calm and sophisticated, Kerzner level of detail */}
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-lg text-[var(--cb-text-muted)] max-w-2xl">
          <p className="text-xl text-[var(--cb-text-primary)] tracking-[-0.1px]">Legacy Resolution and Construction Management are not separate from Ultra-Luxury Development. They are the same discipline applied at different moments in a property’s life.</p>
          <p>We protect value when it is threatened. We create value when it does not yet exist. The tools are identical: obsessive attention, deep listening, and the refusal to accept “good enough.”</p>
        </div>
      </div>

      {/* Featured Projects - Layered Cards */}
      <div className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="group relative overflow-hidden rounded-3xl border border-[#EDE8E0] bg-white p-8">
            <div className="text-xs tracking-[2px] text-[var(--cb-gold)] mb-1">2023 AWARD OF EXCELLENCE</div>
            <div className="font-serif text-3xl tracking-tight mb-8">Best Historic Renovation</div>
            <div className="text-sm text-[var(--cb-text-muted)]">A project that required surgical precision after years of missteps by others. The result feels inevitable.</div>
          </div>
          <div className="group relative overflow-hidden rounded-3xl border border-[#EDE8E0] bg-white p-8">
            <div className="text-xs tracking-[2px] text-[var(--cb-gold)] mb-1">2022 AWARD OF EXCELLENCE</div>
            <div className="font-serif text-3xl tracking-tight mb-8">Best Commercial Renovation</div>
            <div className="text-sm text-[var(--cb-text-muted)]">Complete transformation of a tired commercial property into a space of lasting quality and quiet authority.</div>
          </div>
        </div>
      </div>

      {/* Team - Environmental Style */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-10">
            <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-2">THE TEAM</div>
            <h2 className="font-serif text-5xl tracking-[-1.5px]">People who understand<br />what silence costs.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {[
              { name: "Frank R. Coppola, III", title: "Founder", bio: "Former Wall Street trader turned master builder. 8th Degree Black Belt. A life dedicated to precision and presence." },
              { name: "Paul Cronin", title: "Partner & CFO", bio: "30+ years structuring complex capital. Brings institutional rigor to every project we touch." },
              { name: "Al Zichella", title: "Director, Offshore Development", bio: "Four decades shaping landmark developments. Florida Housing Hall of Fame inductee." },
              { name: "Kan K. Devnani", title: "CTO", bio: "Carnegie Mellon. Builds the systems and thinking that let craftsmanship scale without losing soul." },
            ].map((p, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 border border-[#EDE8E0]">
                  <img src={`/images/previews/${[4,7,11,8][i]}.jpg`} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-serif text-xl tracking-tight">{p.name}</div>
                  <div className="text-xs text-[var(--cb-gold)] tracking-[1.5px]">{p.title}</div>
                  <p className="text-sm text-[var(--cb-text-muted)] mt-3 leading-relaxed">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-6 py-12 text-center border-t border-[#EDE8E0]">
        <p className="text-[var(--cb-text-muted)]">“I rank Coppola Brothers as the gold standard of customer-facing remodeling and construction companies.”</p>
        <div className="mt-3 text-sm text-[var(--cb-text-muted)]">— Sean Thompson, Caliber Home Loans</div>
      </div>

      <PreviewNote version={4} />
    </div>
  );
}
