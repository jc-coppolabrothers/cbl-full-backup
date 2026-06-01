import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Metadata } from "next";

/**
 * CONSTRUCTION MANAGEMENT — Dedicated Page
 * Luxury renovations, complete gut renovations, historic preservation, luxury repositioning.
 * Tone: Quiet confidence and craftsmanship.
 */

export const metadata: Metadata = {
  title: "Construction Management | Luxury Renovation & Historic Preservation",
  description: "Masterful construction management for ultra-luxury homes. Complete renovations, historic restorations, and thoughtful repositioning delivered with obsessive precision and craftsmanship.",
};

const services = [
  "Full Luxury Home Renovations",
  "Complete Gut-to-Finish Transformations",
  "Historic Estate Preservation & Restoration",
  "Luxury Repositioning & Adaptive Reuse",
  "High-End Additions & Expansions",
  "Bespoke Millwork & Finish Carpentry",
];

export default function ConstructionManagementPage() {
  return (
    <div>
      <div className="relative h-[70vh] flex items-end bg-[var(--cb-navy)] text-white pb-14">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=85&w=2400')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70" />
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="uppercase text-xs tracking-[4px] text-[var(--cb-gold)] mb-2">MASTER BUILDERS</div>
          <h1 className="font-serif text-7xl tracking-[-2.8px]">Construction<br />Management</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-2xl tracking-[-0.3px] text-balance">We bring the same obsessive standards to every scale — from a 900-square-foot pied-à-terre to a 28,000-square-foot oceanfront estate — with the same level of care and precision.</p>

        <div className="my-14 h-px bg-gradient-to-r from-transparent via-[var(--cb-gold)]/40 to-transparent" />

        <SectionHeading 
          eyebrow="What We Deliver" 
          title="Disciplined Luxury" 
        />

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mt-10 text-[15px]">
          {services.map((service, i) => (
            <div key={i} className="flex items-start gap-4 py-1">
              <div className="mt-1.5 h-px w-6 bg-[var(--cb-gold)]" />
              {service}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[var(--cb-surface-2)] py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-xl text-[var(--cb-text-muted)]">Every project is led by a dedicated Construction Executive and a hand-selected team of the region’s finest artisans and project managers.</p>
          <div className="mt-10">
            <ElegantButton href="/contact">Discuss Your Renovation</ElegantButton>
          </div>
        </div>
      </div>
    </div>
  );
}
