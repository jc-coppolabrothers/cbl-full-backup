"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import Link from "next/link";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW KERZNER-1: The Quiet Command
 * Main tagline: "Excellence that does not announce itself."
 * Division order: Legacy Resolution → Construction Management → Ultra-Luxury Development
 * Fixed order after: Featured Projects → Meet the Team → Awards → Contact → Testimonials
 */

export default function PreviewKerzner1() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      {/* Large, Powerful Main Tagline */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-20 text-center">
        <h1 className="font-serif text-[56px] md:text-[68px] leading-[0.96] tracking-[-3.2px] text-balance">
          Excellence that does not announce itself.
        </h1>
      </div>

      {/* 1. Legacy Resolution */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/kerzner-previews/20.jpg" alt="Restored historic estate" className="w-full h-full object-cover" />
          {/* Replace with Grok Imagine image: Elegant restored historic mansion in soft morning mist, refined stone and wood details, lush gardens, timeless and serene, Kerzner-inspired, no people */}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
        <div className="relative max-w-3xl mx-auto px-6 py-24 md:py-32 text-white text-center">
          <div className="uppercase tracking-[4px] text-xs mb-4 opacity-80">LEGACY RESOLUTION</div>
          <h2 className="font-serif text-5xl md:text-6xl tracking-[-2.2px] mb-6">We restore what others abandon.</h2>
          <p className="text-xl max-w-md mx-auto mb-10 opacity-90">
            When projects fracture under complexity, we bring the clarity, patience, and expertise to return them to their intended grace.
          </p>
          <Link href="/legacy-resolution" className="inline-flex items-center justify-center rounded-full border border-white/70 px-8 py-3 text-sm tracking-[2px] hover:bg-white hover:text-[var(--cb-navy)] transition-colors">
            EXPLORE LEGACY RESOLUTION
          </Link>
        </div>
      </div>

      {/* 2. Construction Management */}
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid md:grid-cols-2 gap-x-16 items-center">
        <div>
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-4">CONSTRUCTION MANAGEMENT</div>
          <h2 className="font-serif text-5xl tracking-[-2px] mb-6 leading-none">Mastery in every detail.<br />Silence in every decision.</h2>
          <p className="text-[var(--cb-text-muted)] text-lg mb-8 max-w-md">
            We deliver the most demanding projects with the rigor of a master builder and the discretion of a trusted steward.
          </p>
          <Link href="/construction-management" className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors">
            EXPLORE CONSTRUCTION MANAGEMENT
          </Link>
        </div>
        <div className="mt-10 md:mt-0 aspect-[16/10] rounded-2xl overflow-hidden">
          <img src="/images/kerzner-previews/23.jpg" alt="Refined interior detail" className="w-full h-full object-cover" />
          {/* Replace with Grok Imagine image: Luxurious minimalist interior with natural materials and soft dawn light, serene and refined, Kerzner-level hospitality design */}
        </div>
      </div>

      {/* 3. Ultra-Luxury Development */}
      <div className="relative w-full overflow-hidden bg-black text-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[4px] text-xs mb-4 opacity-70">ULTRA-LUXURY DEVELOPMENT</div>
          <h2 className="font-serif text-5xl md:text-6xl tracking-[-2.4px] mb-6">We create places worth protecting for generations.</h2>
          <p className="max-w-lg mx-auto text-xl opacity-80 mb-10">
            Ground-up residences and branded estates on the world’s most discerning coastlines, built to the same uncompromising standards as our finest restorations.
          </p>
          <Link href="/ultra-luxury-development" className="inline-flex items-center justify-center rounded-full border border-white/60 px-8 py-3 text-sm tracking-[2px] hover:bg-white hover:text-black transition-colors">
            DISCOVER ULTRA-LUXURY DEVELOPMENT
          </Link>
        </div>
      </div>

      {/* 4. Featured Projects (fixed order) */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-3">CURATED LEGACY</div>
          <h2 className="font-serif text-5xl tracking-[-1.8px]">Work that earns its silence.</h2>
          <p className="text-[var(--cb-text-muted)] mt-4 max-w-md mx-auto">A selection of projects that demonstrate the depth of our capability across every division.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="group">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl mb-5">
              <img src="/images/kerzner-previews/19.jpg" alt="Coastal estate" className="w-full h-full object-cover" />
              {/* Replace with Grok Imagine image: Modern ultra-luxury villa with infinity pool at sunset, warm stone and glass, Kerzner aesthetic */}
            </div>
            <div className="text-sm tracking-[2px] text-[var(--cb-gold)]">2023 • AWARD OF EXCELLENCE</div>
            <div className="font-serif text-2xl tracking-tight mt-1">Best Historic Renovation</div>
          </div>
          <div className="group">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl mb-5">
              <img src="/images/kerzner-previews/26.jpg" alt="Private estate" className="w-full h-full object-cover" />
              {/* Replace with Grok Imagine image: Serene private infinity pool at dusk overlooking coastline, minimalist luxury */}
            </div>
            <div className="text-sm tracking-[2px] text-[var(--cb-gold)]">2022 • AWARD OF EXCELLENCE</div>
            <div className="font-serif text-2xl tracking-tight mt-1">Best Commercial Transformation</div>
          </div>
        </div>
        <div className="text-center mt-10">
          <Link href="/gallery" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
            EXPLORE ALL PROJECTS
          </Link>
        </div>
      </div>

      {/* 5. Meet the Team (fixed order) */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-3">THE STEWARDS</div>
            <h2 className="font-serif text-5xl tracking-[-1.8px]">A small circle. An unbreakable standard.</h2>
            <p className="text-[var(--cb-text-muted)] mt-4 max-w-md mx-auto">The leaders who bring decades of experience, discipline, and discretion to every engagement.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { name: "Frank R. Coppola, III", title: "Founder", img: "/images/team/frank-coppola.jpg" },
              { name: "Paul Cronin", title: "Partner & CFO", img: "/images/team/paul-cronin.jpg" },
              { name: "Al Zichella", title: "Director, Offshore Development", img: "/images/team/al-zichella.jpg" },
              { name: "Kan K. Devnani", title: "CTO", img: "/images/team/kan-devnani.jpg" },
              { name: "Gregory Stouffer", title: "Director, Capital Markets", img: "/images/team/gregory-stouffer.jpg" },
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto mb-5 w-28 h-28 rounded-full overflow-hidden border border-[#EDE8E0]">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                  {/* TODO: Replace with real professional headshot.
                     Place all leadership headshots in: public/images/team/
                     Filenames: frank-coppola.jpg, paul-cronin.jpg, al-zichella.jpg, kan-devnani.jpg, gregory-stouffer.jpg */}
                </div>
                <div className="font-serif text-xl tracking-tight">{member.name}</div>
                <div className="text-xs tracking-[1.5px] text-[var(--cb-gold)] mt-1">{member.title}</div>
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
        <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-4">RECOGNITION</div>
        <h2 className="font-serif text-4xl tracking-[-1.2px] mb-8">A record that speaks for itself.</h2>
        <p className="text-[var(--cb-text-muted)] text-lg leading-relaxed mb-6">
          Multiple Awards of Excellence from the Metropolitan Builders &amp; Contractors Association of New Jersey, Prism Award recipients, Florida Master Builder, and long-standing leadership roles within the Florida Home Builders Association.
        </p>
        <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
          VIEW FULL CREDENTIALS
        </Link>
      </div>

      {/* 7. Contact (fixed order) */}
      <div className="bg-white py-16 border-y border-[#EDE8E0]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-4">BEGIN THE CONVERSATION</div>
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
        <p className="text-2xl leading-tight tracking-[-0.4px] text-[var(--cb-text-primary)]">
          “I will always recommend Coppola Brothers because they have earned my trust in the quality of their work and that, at the end of the day, there will be no monetary surprises.”
        </p>
        <div className="mt-6 text-sm text-[var(--cb-text-muted)]">— Sue Nordstrom, West Palm Beach &amp; New Jersey</div>
      </div>

      <PreviewNote version={1} />
    </div>
  );
}
