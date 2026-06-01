"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW 03 — THE COASTAL STANDARD
 * Crisp, modern, oceanic.
 * Strong architectural presence, horizontal flows, confident serenity.
 */

export default function Preview3() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      <div className="max-w-4xl mx-auto px-6 pt-16 pb-14">
        <div className="text-[10px] tracking-[3.5px] text-[var(--cb-gold)] mb-3">ULTRA-LUXURY DEVELOPMENT</div>
        <h1 className="font-serif text-6xl tracking-[-2.8px] leading-[0.95]">We create places<br />worth protecting for generations.</h1>
      </div>

      {/* Strong Architectural Image */}
      <div className="w-full aspect-[16/9] overflow-hidden">
        <img src="/images/previews/15.jpg" alt="Crisp modern coastal residence" className="w-full h-full object-cover" />
        {/* Replace with Grok Imagine image: Crisp modern luxury coastal residence with strong architectural lines, large glass, pale stone, calm sea in background, cool serene light, Hilton LXR aesthetic */}
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-x-16">
        <div>
          <div className="text-[10px] tracking-[2.5px] text-[var(--cb-gold)] mb-2">CONSTRUCTION MANAGEMENT</div>
          <h3 className="font-serif text-4xl tracking-tight mb-6">Execution at the highest level.</h3>
        </div>
        <div className="text-[var(--cb-text-muted)] text-[15px] leading-relaxed">
          From complex historic restorations to new ground-up residences on the most exclusive coastlines, our Construction Management practice delivers with the same obsessive attention to detail. Schedule, quality, and discretion are non-negotiable.
        </div>
      </div>

      {/* Horizontal Scroll Projects */}
      <div className="border-y border-[#EDE8E0] py-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 mb-6">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-xs tracking-[2.5px] text-[var(--cb-gold)]">SIGNATURE PLACES</div>
              <div className="font-serif text-3xl tracking-tight">A standard that travels.</div>
            </div>
            <div className="text-xs tracking-widest text-[var(--cb-text-muted)] hidden md:block">SCROLL HORIZONTALLY →</div>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-8 pl-6 pr-12 snap-x snap-mandatory scrollbar-hide">
          {[ 
            { src: "/images/previews/12.jpg", label: "Private Coastal Estate" },
            { src: "/images/previews/1.jpg", label: "2023 Award Winner" },
            { src: "/images/previews/5.jpg", label: "Legacy Transformation" },
          ].map((item, i) => (
            <div key={i} className="min-w-[82%] md:min-w-[38%] snap-start rounded-2xl overflow-hidden border border-[#EDE8E0] bg-white">
              <div className="aspect-video relative">
                <img src={item.src} alt={item.label} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 text-sm tracking-tight">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team - Clean Grid */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="mb-10">
          <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] mb-2">LEADERSHIP</div>
          <h2 className="font-serif text-5xl tracking-[-1.5px]">The standard is personal.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Frank R. Coppola, III", title: "Founder", img: "/images/previews/4.jpg" },
            { name: "Al Zichella", title: "Director, Offshore Development", img: "/images/previews/11.jpg" },
            { name: "Gregory Stouffer", title: "Director, Capital Markets", img: "/images/previews/8.jpg" },
          ].map((p, i) => (
            <div key={i} className="flex gap-5 items-start">
              <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-[#EDE8E0]">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="font-serif text-xl tracking-tight">{p.name}</div>
                <div className="text-xs text-[var(--cb-gold)] tracking-[1.5px] mt-0.5">{p.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Consolidated Recognition */}
      <div className="bg-white py-14 border-y border-[#EDE8E0]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="text-[10px] tracking-[2.5px] text-[var(--cb-gold)] mb-3">AWARDS &amp; CERTIFICATIONS</div>
          <p className="text-[var(--cb-text-muted)]">Florida Certified Building Contractor • Multiple Awards of Excellence • Prism Awards • Florida Master Builder • Leadership, Florida Home Builders Association</p>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-6 py-16 text-center">
        <p className="text-[15px] text-[var(--cb-text-muted)]">“Those types of relationships are rare, which is why I wholeheartedly recommend Coppola Brothers for any construction project.”</p>
        <div className="mt-4 text-sm text-[var(--cb-text-muted)]">— Ken Kaplan, Quantum Wellness</div>
      </div>

      <PreviewNote version={3} />
    </div>
  );
}
