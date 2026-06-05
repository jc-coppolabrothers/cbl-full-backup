import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Metadata } from "next";

/**
 * ULTRA-LUXURY DEVELOPMENT — Dedicated Page
 * 
 * Aesthetic: Sophisticated, confident, "old money" / understated elegance.
 * Calm, authoritative, premium without being flashy. Refined, spacious, investor-oriented.
 * Distinct from Construction Management: more generous whitespace, flowing prose,
 * cinematic serene imagery, less dense layout, light elegant backgrounds.
 * 
 * Images: Use local paths under public/images/ultra-luxury-development/ (placeholders ready).
 * Replace with real high-res serene images per guidance.
 */

export const metadata: Metadata = {
  title: "Ultra-Luxury Development | World-Class Destinations",
  description: "Coppola Brothers assembles exceptional teams and capital to deliver world-class ultra-luxury destinations.",
};

export default function UltraLuxuryDevelopmentPage() {
  return (
    <div className="bg-[#F8F6F1]">
      {/* Hero Section */}
      <div className="relative h-[75vh] flex items-center justify-center text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('/images/ultra-luxury-development/hero/hero.jpg')" }} 
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center max-w-3xl px-6">
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-4">ULTRA-LUXURY DEVELOPMENT</div>
          <p className="text-3xl md:text-4xl tracking-[-0.5px] text-white/95 text-balance">
            We assemble exceptional teams and capital to deliver world-class ultra-luxury destinations.
          </p>
        </div>
      </div>

      {/* Our Role */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading 
              eyebrow="Our Role" 
              title="Assembling World-Class Ultra-Luxury Projects" 
            />
            <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 text-[17px] leading-relaxed">
              <p>Coppola Brothers sits at the center of every ultra-luxury development we pursue. We identify exceptional land, assemble the right capital partners, and bring in the highest-caliber operators. We coordinate and align all critical elements required for a project to succeed at the highest level, treating each development as a collective effort where every participant must perform at their best.</p>
            </div>
          </div>
          <div>
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#EDE8E0]">
              <img 
                src="/images/ultra-luxury-development/role/role.jpg" 
                alt="Clean, professional image of a high-end architectural rendering or refined resort setting" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* The Strength of Our Team */}
      <div className="border-t border-[#EDE8E0] bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#EDE8E0]">
                <img 
                  src="/images/ultra-luxury-development/team/team.jpg" 
                  alt="Refined, professional photograph of a high-end meeting or collaboration setting that feels sophisticated and intentional" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <SectionHeading 
                eyebrow="The Strength of Our Team" 
                title="Our Team" 
              />
              <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 text-[17px] leading-relaxed">
                <p>We have built a team with the experience and capability to deliver true ultra-luxury projects. Our leadership brings together expertise in finance, capital markets, offshore operations, and technology, all working in concert toward a single standard of excellence. Our group understands what it takes to move a project from vision to reality at the highest level.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Approach */}
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <SectionHeading 
          eyebrow="Our Approach" 
          title="White Glove Execution" 
          align="center"
        />
        <div className="prose prose-lg max-w-3xl mx-auto text-[var(--cb-text-muted)] mt-6 text-[17px] leading-relaxed">
          <p>We approach every development with a commitment to excellence. From land assembly to operator selection and final execution, we ensure every component meets the highest standards. This disciplined approach creates projects that feel inevitable rather than forced.</p>
        </div>
      </div>

      {/* Who We Work With */}
      <div className="border-t border-[#EDE8E0] bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading 
                eyebrow="Who We Work With" 
                title="Partners at the Highest Level" 
              />
              <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 text-[17px] leading-relaxed">
                <p>Our ultra-luxury development work is designed for equity partners, debt providers, operators, and landowners who are looking to create something of lasting value. We speak the language of capital and understand the importance of alignment across the entire capital stack. We are not building for individual homeowners.</p>
              </div>
            </div>
            <div>
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#EDE8E0]">
                <img 
                  src="/images/ultra-luxury-development/resort/resort.jpg" 
                  alt="Clean, professional image of a high-end resort setting that feels exclusive" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Ambition */}
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <SectionHeading 
          eyebrow="Our Ambition" 
          title="Setting the Standard on North Caicos" 
          align="center"
        />
        <div className="prose prose-lg max-w-3xl mx-auto text-[var(--cb-text-muted)] mt-6 text-[17px] leading-relaxed">
          <p>We see an opportunity to become the primary source for ultra-luxury development on North Caicos. The island offers rare, pristine land with extraordinary potential. We are building toward a position where Coppola Brothers is recognized as the team that delivers the highest-caliber projects in this part of the world.</p>
        </div>
      </div>

      {/* CTA - kept as is */}
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <div className="border border-[#EDE8E0] rounded-3xl p-12 text-center bg-white">
          <div className="text-[var(--cb-gold)] tracking-[2.5px] text-sm mb-3">FOR QUALIFIED PARTNERS</div>
          <h2 className="font-serif text-3xl tracking-tight mb-4">Let's create something of lasting significance together.</h2>
          <p className="text-[var(--cb-text-muted)] mb-8 max-w-md mx-auto">We selectively pursue a small number of extraordinary projects with partners who share our vision.</p>
          <ElegantButton href="/contact" variant="gold">Inquire About Partnerships</ElegantButton>
        </div>
      </div>
    </div>
  );
}
