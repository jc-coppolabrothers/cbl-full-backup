"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import Link from "next/link";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW KERZNER-3: The Invisible Architecture
 * Main tagline: "Transformation that feels inevitable."
 * Division order: Ultra-Luxury Development → Legacy Resolution → Construction Management
 * Fixed order after: Featured Projects → Meet the Team → Awards → Contact → Testimonials
 */

export default function PreviewKerzner3() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      {/* Large, Powerful Main Tagline */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-20 text-center">
        <h1 className="font-serif text-[56px] md:text-[68px] leading-[0.96] tracking-[-3.2px] text-balance">
          Transformation that feels inevitable.
        </h1>
      </div>

      {/* 1. Ultra-Luxury Development */}
      <div className="relative w-full overflow-hidden bg-black text-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[4px] text-xs mb-4 opacity-70">ULTRA-LUXURY DEVELOPMENT</div>
          <h2 className="font-serif text-5xl md:text-6xl tracking-[-2.4px] mb-6">We design for the long memory of place.</h2>
          <p className="max-w-lg mx-auto text-xl opacity-80 mb-10">
            Private estates and branded residences created with the same rigor and foresight that has defined our most celebrated restorations.
          </p>
          <Link href="/ultra-luxury-development" className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3 text-sm tracking-[2px] hover:bg-white hover:text-black transition-colors">
            DISCOVER ULTRA-LUXURY DEVELOPMENT
          </Link>
        </div>
      </div>

      {/* 2. Legacy Resolution */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-x-12 items-center">
          <div className="md:pr-8">
            <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-3">LEGACY RESOLUTION</div>
            <h2 className="font-serif text-5xl tracking-[-2px] mb-6 leading-tight">We turn the unmanageable into the unforgettable.</h2>
          </div>
          <div>
            <p className="text-lg text-[var(--cb-text-muted)] mb-8">When projects lose their way, we bring them home with surgical precision and profound respect for the original vision.</p>
            <Link href="/legacy-resolution" className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors">
              EXPLORE LEGACY RESOLUTION
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Construction Management */}
      <div className="relative w-full aspect-[16/9] overflow-hidden flex items-center">
        <img src="/images/kerzner-previews/26.jpg" alt="Serene coastal pool at dusk" className="absolute inset-0 w-full h-full object-cover" />
        {/* Replace with Grok Imagine image: Serene private infinity pool at dusk overlooking dramatic coastline, warm ambient lighting, minimalist luxury, Kerzner style */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative max-w-3xl mx-auto px-6 text-white text-center">
          <div className="uppercase tracking-[4px] text-xs mb-4 opacity-80">CONSTRUCTION MANAGEMENT</div>
          <h2 className="font-serif text-5xl md:text-6xl tracking-[-2.2px] mb-6">We build what others only imagine.</h2>
          <p className="max-w-md mx-auto text-xl mb-8 opacity-90">From the most complex historic rescues to new estates of lasting significance.</p>
          <Link href="/construction-management" className="inline-flex items-center justify-center rounded-full border border-white px-8 py-3 text-sm tracking-[2px] hover:bg-white hover:text-black transition-colors">
            EXPLORE CONSTRUCTION MANAGEMENT
          </Link>
        </div>
      </div>

      {/* 4. Featured Projects (fixed order) */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-2">CURATED LEGACY</div>
          <h2 className="font-serif text-5xl tracking-[-1.5px]">Work that earns its silence.</h2>
          <p className="text-[var(--cb-text-muted)] mt-4 max-w-md mx-auto">A carefully selected body of work that demonstrates the quiet power of our integrated approach.</p>
        </div>
        <div className="space-y-6">
          <div className="grid md:grid-cols-5 gap-6 items-center bg-white p-8 rounded-2xl border border-[#EDE8E0]">
            <div className="md:col-span-3">
              <div className="text-xs tracking-[2px] text-[var(--cb-gold)]">2023 AWARD OF EXCELLENCE</div>
              <div className="font-serif text-3xl tracking-tight mt-1">Best Historic Renovation</div>
            </div>
            <div className="md:col-span-2 text-[var(--cb-text-muted)] text-sm">A once-compromised estate returned to quiet dignity through patience and uncompromising standards.</div>
          </div>
          <div className="grid md:grid-cols-5 gap-6 items-center bg-white p-8 rounded-2xl border border-[#EDE8E0]">
            <div className="md:col-span-3">
              <div className="text-xs tracking-[2px] text-[var(--cb-gold)]">2022 AWARD OF EXCELLENCE</div>
              <div className="font-serif text-3xl tracking-tight mt-1">Best Commercial Renovation</div>
            </div>
            <div className="md:col-span-2 text-[var(--cb-text-muted)] text-sm">A tired property reimagined as a space of lasting authority and refined presence.</div>
          </div>
        </div>
        <div className="text-center mt-10">
          <Link href="/gallery" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
            EXPLORE THE PORTFOLIO
          </Link>
        </div>
      </div>

      {/* 5. Meet the Team (fixed order) */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-2">THE CIRCLE</div>
            <h2 className="font-serif text-5xl tracking-[-1.5px]">Those who make the invisible visible.</h2>
            <p className="text-[var(--cb-text-muted)] mt-3 max-w-md mx-auto">A leadership group united by decades of experience and a shared belief that the highest form of craft is often the least visible.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {[
              { name: "Frank R. Coppola, III", title: "Founder", img: "/images/team/frank-coppola.jpg" },
              { name: "Paul Cronin", title: "Partner & CFO", img: "/images/team/paul-cronin.jpg" },
              { name: "Al Zichella", title: "Director, Offshore Development", img: "/images/team/al-zichella.jpg" },
            ].map((m, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-20 h-20 flex-shrink-0 rounded-full overflow-hidden border border-[#EDE8E0]">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                  {/* TODO: Use real headshot from public/images/team/ */}
                </div>
                <div>
                  <div className="font-serif text-2xl tracking-tight">{m.name}</div>
                  <div className="text-xs tracking-[1.5px] text-[var(--cb-gold)]">{m.title}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
              MEET THE FULL TEAM
            </Link>
          </div>
        </div>
      </div>

      {/* 6. Awards, Certifications & Partnerships (fixed order) */}
      <div className="max-w-3xl mx-auto px-6 py-16 text-center border-t border-[#EDE8E0]">
        <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-4">RECOGNITION</div>
        <h2 className="font-serif text-4xl tracking-[-1.2px] mb-8">A record that speaks for itself.</h2>
        <p className="text-[var(--cb-text-muted)] text-lg leading-relaxed mb-6">
          Multiple Awards of Excellence • Prism Award recipients • Florida Master Builder • Florida Certified Building Contractor • Leadership roles, Florida Home Builders Association.
        </p>
        <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
          VIEW FULL CREDENTIALS
        </Link>
      </div>

      {/* 7. Contact (fixed order) */}
      <div className="bg-white py-16 border-y border-[#EDE8E0]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-4">THE FIRST STEP</div>
          <h2 className="font-serif text-4xl tracking-[-1.2px] mb-6">Discretion is the first step.</h2>
          <p className="text-[var(--cb-text-muted)] text-lg mb-8">
            Every meaningful project begins with a private conversation. We welcome the opportunity to listen and understand your situation with complete confidentiality.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors">
            SCHEDULE A PRIVATE CONSULTATION
          </Link>
        </div>
      </div>

      {/* 8. Testimonials */}
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p className="text-2xl leading-tight tracking-[-0.3px] text-[var(--cb-text-primary)]">
          “It is truly wonderful when you find a construction management team that you have confidence in not only their abilities but also that everything is done to code… You cannot be in better hands.”
        </p>
        <div className="mt-6 text-sm text-[var(--cb-text-muted)]">— Sue Nordstrom, West Palm Beach &amp; New Jersey</div>
      </div>

      <PreviewNote version={3} />
    </div>
  );
}
