import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Metadata } from "next";

/**
 * COPPOLA BROTHERS — Ultra-Luxury Development
 * 
 * Exact positioning:
 * "Completely obsessed with understated elegance and refinement. Catering to the global elite 
 * through strategic partnerships with the world’s most prestigious hospitality brands 
 * on the most exotic, exclusive, and luxurious coastlines."
 */

export const metadata: Metadata = {
  title: "Ultra-Luxury Development | Branded Residences",
  description: "Coppola Brothers creates extraordinary ultra-luxury real estate through strategic partnerships with the world’s most prestigious hospitality brands on the planet’s most exclusive coastlines.",
};

export default function UltraLuxuryDevelopmentPage() {
  return (
    <div className="bg-[#F8F6F1]">
      {/* Cinematic Hero */}
      <div className="relative min-h-[92vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540541338287-41700207dee6?q=85&w=2400')" }} />
        <div className="absolute inset-0 bg-black/55" />
        
        <div className="relative z-10 text-center max-w-4xl px-6">
          <div className="text-xs tracking-[4px] text-[var(--cb-gold)] mb-4">A DIVISION OF COPPOLA BROTHERS</div>
          <h1 className="font-serif text-[64px] md:text-[78px] tracking-[-2.5px] leading-none mb-4">Ultra-Luxury<br />Development</h1>
          <p className="text-2xl tracking-tight text-white/90">Global vision. Quiet luxury.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-xl tracking-[-0.25px] text-balance">
          We are completely obsessed with understated elegance and refinement.<br className="hidden md:block" />
          We develop extraordinary branded residences for the global elite in strategic partnership with the world’s most prestigious hospitality brands — on the most exclusive coastlines.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20">
        <SectionHeading 
          eyebrow="The Standard" 
          title="Branded Residences at the Highest Level" 
          description="We do not build product. We create legacy assets in collaboration with brands that define quiet luxury."
          align="center"
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {[
            { title: "Strategic Partnerships", desc: "We align exclusively with the most respected names in global hospitality — Kerzner, Aman, Four Seasons, and others of equal caliber." },
            { title: "Extraordinary Locations", desc: "Private islands, untouched Caribbean coastlines, the Mediterranean’s most protected enclaves, and emerging ultra-luxury frontiers." },
            { title: "Obsessive Refinement", desc: "Architecture that whispers. Interiors that endure. Service infrastructure that rivals the finest hotels on earth." },
          ].map((item, idx) => (
            <div key={idx} className="luxury-card p-9">
              <div className="font-serif text-3xl tracking-tight mb-6">{item.title}</div>
              <p className="text-[var(--cb-text-muted)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[var(--cb-navy)] py-16 text-white">
        <div className="max-w-xl mx-auto text-center px-6">
          <div className="text-[var(--cb-gold)] tracking-[2.5px] text-sm mb-4">FOR QUALIFIED INVESTORS &amp; FAMILY OFFICES</div>
          <p className="text-2xl tracking-tight mb-8">We selectively develop a small number of extraordinary projects each decade.</p>
          <ElegantButton href="/contact" variant="gold">Inquire About Current Opportunities</ElegantButton>
        </div>
      </div>
    </div>
  );
}
