"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW 01 — THE QUIET EDIT
 * Extreme minimalism. Rosewood-level restraint.
 * Massive singular images. Very little text. Maximum serenity.
 */

export default function Preview1() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      {/* Hero Statement — Extremely minimal */}
      <div className="max-w-2xl mx-auto px-6 pt-20 pb-24 text-center">
        <div className="text-[10px] tracking-[4px] text-[var(--cb-gold)] mb-6">A PLATFORM OF QUIET EXCELLENCE</div>
        <h1 className="font-serif text-[58px] leading-[0.96] tracking-[-2.8px] text-balance">
          We transform<br />the difficult<br />into the inevitable.
        </h1>
      </div>

      {/* Large Singular Image 1 */}
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-black">
        <img 
          src="/images/previews/1.jpg" 
          alt="Serene ultra-luxury coastal villa at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Replace with Grok Imagine image: Serene ultra-luxury modern coastal villa at golden hour, minimalist architecture with natural stone and warm wood, calm ocean view, soft diffused light, inspired by Six Senses and Rosewood Hotels, cinematic, no people */}
      </div>

      {/* Minimal Text Block */}
      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <p className="text-[17px] leading-tight tracking-[-0.2px] text-[var(--cb-text-muted)]">
          Across Legacy Resolution, Construction Management, and Ultra-Luxury Development, we bring the same standard: precision without noise, excellence without spectacle.
        </p>
      </div>

      {/* Featured Projects — Very sparse */}
      <div className="max-w-5xl mx-auto px-6 pb-20">
        <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-3">SELECTED WORK</div>
        <h2 className="font-serif text-5xl tracking-[-2px] mb-16">Projects that speak quietly.</h2>

        <div className="space-y-16">
          <div>
            <div className="aspect-[16/9] bg-zinc-900 rounded-2xl overflow-hidden mb-6">
              <img src="/images/previews/3.jpg" alt="Historic estate restoration" className="w-full h-full object-cover" />
              {/* Replace with Grok Imagine image: Elegant historic estate restoration in soft morning light, refined stone facade with mature landscaping, serene and timeless, quiet luxury */}
            </div>
            <div className="max-w-md">
              <div className="text-xs tracking-[2px] text-[var(--cb-gold)]">2023 • AWARD OF EXCELLENCE</div>
              <div className="font-serif text-3xl tracking-tight mt-2">Best Historic Renovation</div>
            </div>
          </div>

          <div>
            <div className="aspect-[16/9] bg-zinc-900 rounded-2xl overflow-hidden mb-6">
              <img src="/images/previews/5.jpg" alt="Coastal luxury estate" className="w-full h-full object-cover" />
              {/* Replace with Grok Imagine image: Serene luxury estate with reflecting pool at dusk, minimalist design, warm stone and glass, calm water reflection */}
            </div>
            <div className="max-w-md">
              <div className="text-xs tracking-[2px] text-[var(--cb-gold)]">2022 • AWARD OF EXCELLENCE</div>
              <div className="font-serif text-3xl tracking-tight mt-2">Best Commercial Transformation</div>
            </div>
          </div>
        </div>
      </div>

      {/* Meet the Team — Extremely minimal */}
      <div className="border-t border-[#EDE8E0] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-3">LEADERSHIP</div>
          <h2 className="font-serif text-5xl tracking-[-2px] mb-12">A small group.<br />A long standard.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            {[
              { name: "Frank R. Coppola, III", title: "Founder", img: "/images/previews/4.jpg" },
              { name: "Paul Cronin", title: "Partner & CFO", img: "/images/previews/7.jpg" },
              { name: "Al Zichella", title: "Director, Offshore Development", img: "/images/previews/11.jpg" },
            ].map((person, i) => (
              <div key={i}>
                <div className="aspect-square bg-zinc-200 rounded-full overflow-hidden mb-6">
                  <img src={person.img} alt={person.name} className="w-full h-full object-cover grayscale-[0.2]" />
                  {/* Replace with Grok Imagine image: Professional executive headshot of a distinguished man in his 60s, calm confident expression, high-end luxury brand photography, square format */}
                </div>
                <div className="font-serif text-2xl tracking-tight">{person.name}</div>
                <div className="text-sm text-[var(--cb-gold)] tracking-[1.5px] mt-1">{person.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Consolidated Awards */}
      <div className="max-w-xl mx-auto px-6 py-16 text-center border-t border-[#EDE8E0]">
        <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-4">RECOGNITION</div>
        <p className="text-[15px] text-[var(--cb-text-muted)] leading-relaxed">
          Multiple Awards of Excellence from the Metropolitan Builders &amp; Contractors Association of New Jersey, Prism Award recipients, Florida Master Builder, and long-standing leadership roles within the Florida Home Builders Association.
        </p>
      </div>

      {/* Testimonials — One powerful quote */}
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-[17px] leading-tight tracking-[-0.3px] italic text-[var(--cb-text-primary)]">
          “I will always recommend Coppola Brothers because they have earned my trust in the quality of their work and that, at the end of the day, there will be no monetary surprises.”
        </p>
        <div className="mt-8 text-sm text-[var(--cb-text-muted)]">— Sue Nordstrom, West Palm Beach</div>
      </div>

      <PreviewNote version={1} />
    </div>
  );
}
