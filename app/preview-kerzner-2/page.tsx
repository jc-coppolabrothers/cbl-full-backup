"use client";

import { HeroVideoMontage } from "@/components/home/HeroVideoMontage";
import Link from "next/link";
import { PreviewNote } from "@/components/common/PreviewNote";

/**
 * PREVIEW KERZNER-2: Stewardship Reimagined
 * Main tagline: "We protect what time has made sacred."
 * Division order: Construction Management → Ultra-Luxury Development → Legacy Resolution
 * Fixed order after: Featured Projects → Meet the Team → Awards → Contact → Testimonials
 */

export default function PreviewKerzner2() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      <HeroVideoMontage />

      {/* Large, Powerful Main Tagline */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-20 text-center">
        <h1 className="font-serif text-[56px] md:text-[66px] leading-[0.96] tracking-[-3px] text-balance">
          We protect what time has made sacred.
        </h1>
      </div>

      {/* 1. Construction Management */}
      <div className="border-y border-[#EDE8E0] py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-3">CONSTRUCTION MANAGEMENT</div>
          <h2 className="font-serif text-5xl tracking-[-1.8px] mb-6">We build with the discipline of those who have seen everything.</h2>
          <p className="text-lg text-[var(--cb-text-muted)] mb-8 max-w-md mx-auto">
            From complex historic rescues to new ground-up work, our teams deliver with the same obsessive standards of quality and discretion.
          </p>
          <Link href="/construction-management" className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors">
            EXPLORE CONSTRUCTION MANAGEMENT
          </Link>
        </div>
      </div>

      {/* 2. Ultra-Luxury Development */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-12 gap-x-8 items-center">
          <div className="md:col-span-7">
            <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-3">ULTRA-LUXURY DEVELOPMENT</div>
            <h2 className="font-serif text-5xl tracking-[-2px] mb-6 leading-[0.95]">We create places that future generations will thank us for.</h2>
            <p className="text-lg text-[var(--cb-text-muted)] max-w-lg mb-8">
              Branded residences and private estates on the world’s most discerning coastlines, conceived with the same care we bring to historic rescue.
            </p>
            <Link href="/ultra-luxury-development" className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors">
              DISCOVER ULTRA-LUXURY DEVELOPMENT
            </Link>
          </div>
          <div className="md:col-span-5 mt-10 md:mt-0">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img src="/images/kerzner-previews/24.jpg" alt="Aerial luxury estate" className="w-full h-full object-cover" />
              {/* Replace with Grok Imagine image: Aerial view of private ultra-luxury peninsula estate with multiple pavilions, protected cove, Kerzner inspired */}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Legacy Resolution */}
      <div className="relative -mt-8 max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl p-10 md:p-14 shadow-sm border border-[#EDE8E0]">
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-3">LEGACY RESOLUTION</div>
          <h2 className="font-serif text-5xl tracking-[-1.8px] mb-5">We make the impossible feel inevitable.</h2>
          <p className="text-lg text-[var(--cb-text-muted)] max-w-2xl mb-8">
            When projects reach a breaking point, we bring the clarity, resources, and resolve to transform crisis into quiet triumph.
          </p>
          <Link href="/legacy-resolution" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
            EXPLORE LEGACY RESOLUTION
          </Link>
        </div>
      </div>

      {/* 4. Featured Projects (fixed order) */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-6 mb-8">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs tracking-[2.5px] text-[var(--cb-gold)]">CURATED WORK</div>
              <div className="font-serif text-4xl tracking-tight">Projects that define the standard.</div>
              <p className="text-[var(--cb-text-muted)] mt-2">A curated selection of transformations that speak to the depth of our integrated platform.</p>
            </div>
          </div>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-8 pl-6 pr-12 snap-x snap-mandatory">
          {[
            { src: "/images/kerzner-previews/19.jpg", title: "2023 Award of Excellence — Historic Renovation" },
            { src: "/images/kerzner-previews/26.jpg", title: "Private Coastal Estate Transformation" },
          ].map((item, i) => (
            <div key={i} className="min-w-[75%] md:min-w-[42%] snap-start rounded-2xl overflow-hidden border border-[#EDE8E0] bg-white flex-shrink-0">
              <div className="aspect-video">
                <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 text-sm tracking-tight font-medium">{item.title}</div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link href="/gallery" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
            EXPLORE THE FULL PORTFOLIO
          </Link>
        </div>
      </div>

      {/* 5. Meet the Team (fixed order) */}
      <div className="max-w-5xl mx-auto px-6 py-16 border-t border-[#EDE8E0]">
        <div className="mb-10">
          <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-2">THE TEAM</div>
          <h2 className="font-serif text-5xl tracking-[-1.5px]">Those who carry the standard forward.</h2>
          <p className="text-[var(--cb-text-muted)] mt-3 max-w-md">A leadership group defined by decades of experience, institutional knowledge, and a shared commitment to quiet excellence.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Frank R. Coppola, III", title: "Founder", img: "/images/team/frank-coppola.jpg" },
            { name: "Paul Cronin", title: "Partner & CFO", img: "/images/team/paul-cronin.jpg" },
            { name: "Al Zichella", title: "Director, Offshore Development", img: "/images/team/al-zichella.jpg" },
          ].map((m, i) => (
            <div key={i} className="flex gap-5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border border-[#EDE8E0] flex-shrink-0">
                <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                {/* TODO: Use real headshot from public/images/team/ */}
              </div>
              <div>
                <div className="font-serif text-xl tracking-tight">{m.name}</div>
                <div className="text-xs text-[var(--cb-gold)] tracking-[1.5px]">{m.title}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
            MEET THE FULL LEADERSHIP
          </Link>
        </div>
      </div>

      {/* 6. Awards, Certifications & Partnerships (fixed order) */}
      <div className="bg-white py-14 border-y border-[#EDE8E0]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="text-xs tracking-[2.5px] text-[var(--cb-gold)] mb-3">RECOGNITION &amp; STANDING</div>
          <h2 className="font-serif text-4xl tracking-[-1.2px] mb-6">A legacy of quiet validation.</h2>
          <p className="text-[var(--cb-text-muted)] mb-8">Awards of Excellence • Prism Awards • Florida Master Builder • Florida Certified Building Contractor • Leadership roles across the Florida Home Builders Association.</p>
          <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors">
            VIEW OUR CREDENTIALS
          </Link>
        </div>
      </div>

      {/* 7. Contact (fixed order) */}
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-4">THE FIRST STEP</div>
        <h2 className="font-serif text-4xl tracking-[-1.2px] mb-6">Every exceptional outcome begins with a private conversation.</h2>
        <p className="text-[var(--cb-text-muted)] text-lg mb-8">
          We approach every inquiry with the same discretion and seriousness with which we approach our work. We welcome the opportunity to listen.
        </p>
        <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors">
          BEGIN A PRIVATE CONVERSATION
        </Link>
      </div>

      {/* 8. Testimonials */}
      <div className="border-t border-[#EDE8E0] py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-xl leading-snug tracking-[-0.2px]">“Coppola Brothers stepped in, organized the entire process, delivered top-notch quality, and acted as true partners. Those types of relationships are rare.”</p>
          <div className="mt-4 text-sm text-[var(--cb-text-muted)]">— Ken Kaplan, Quantum Wellness</div>
        </div>
      </div>

      <PreviewNote version={2} />
    </div>
  );
}
