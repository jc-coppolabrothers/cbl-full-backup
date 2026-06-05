import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Metadata } from "next";

/**
 * OWNER'S REPRESENTATION — Dedicated Page
 * 
 * Professional, empathetic, sophisticated with understated elegance.
 * Focused on clarity, resolution, and trusted advisory work.
 * Distinct from Construction Management: more spacious, prose-oriented, advisory tone;
 * calm imagery of resolution rather than active construction; Our Approach now uses full-bleed
 * background image with dark overlay and centered white text (matching landing CM hero style);
 * new Impact Projects section highlighting subject matter authority.
 * 
 * Generous white space, light backgrounds, refined cards, and clear visual hierarchy.
 * Uses SectionHeading + ElegantButton for site consistency.
 * 
 * Exact structure and copy per spec. All taglines kept under 6 words; explanations in descriptions.
 */

export const metadata: Metadata = {
  title: "Owner's Representation | Complex Project Resolution",
  description: "We step in when projects lose direction. Coppola Brothers provides trusted owner's representation — reactive resolution for projects gone off track and proactive oversight for complex projects — with high-agency problem solving and clear outcomes.",
};

export default function OwnersRepresentationPage() {
  return (
    <div className="bg-[#F8F6F1]">
      {/* Hero Section */}
      <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('/images/owners-representation/hero/hero.jpg')" }} 
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center max-w-3xl px-6">
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-4">OWNER'S REPRESENTATION</div>
          <p className="text-3xl md:text-4xl tracking-[-0.5px] text-white/95 text-balance">
            We step in when projects lose direction.
          </p>
        </div>
      </div>

      {/* What We Do */}
      <div className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#EDE8E0]">
                <img 
                  src="/images/owners-representation/what-we-do/single-point.jpg" 
                  alt="Refined, professional image representing a single point of contact — elegant advisor or trusted representative in a calm, sophisticated meeting or advisory setting" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
            <div>
              <SectionHeading 
                eyebrow="What We Do" 
                title="Single Point of Contact" 
              />
              <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 text-[17px] leading-relaxed">
                <p>We act as a single point of contact for owners, ensuring their vision is realized. Whether a project has gone off course or requires specialized oversight from the beginning, we bring high-agency problem-solving to complex situations.</p>
                <p>We represent the owner’s interests clearly and effectively, whether the owner is a board of directors, a high-net-worth individual, or a corporate team.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Ways We Help */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionHeading 
          eyebrow="Two Ways We Help" 
          title="Whether reactive or proactive" 
          align="center"
        />
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-2xl border border-[#EDE8E0]">
            <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3">REACTIVE RESOLUTION</div>
            <h3 className="font-serif text-3xl tracking-tight mb-4">Resolving Projects Gone Off Track</h3>
            <p className="text-[var(--cb-text-muted)] text-[15px] leading-relaxed">When projects have lost direction or momentum, we step in to diagnose issues and implement practical solutions. Our role is to get things back on track while protecting the owner’s interests and restoring confidence in the outcome.</p>
          </div>
          <div className="bg-white p-10 rounded-2xl border border-[#EDE8E0]">
            <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3">PROACTIVE OVERSIGHT</div>
            <h3 className="font-serif text-3xl tracking-tight mb-4">Oversight for Complex Projects</h3>
            <p className="text-[var(--cb-text-muted)] text-[15px] leading-relaxed">For highly complex projects, we provide ongoing representation to ensure alignment between the owner’s vision and execution on site from the very beginning. This prevents problems before they arise and keeps the project moving forward with clarity.</p>
          </div>
        </div>
      </div>

      {/* Our Approach */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/owners-representation/approach/collaboration.jpg" 
            alt="High-quality, cerebral image representing professional collaboration — elegant and understated scene of lawyers, architects, and engineers in a refined meeting setting" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />
        <div className="relative max-w-3xl mx-auto px-6 py-24 md:py-32 text-white text-center">
          <div className="uppercase tracking-[4px] text-xs mb-4 opacity-80">OUR APPROACH</div>
          <h2 className="font-serif text-5xl md:text-6xl tracking-[-2.2px] mb-6">Strategic Problem Solving</h2>
          <p className="text-xl max-w-md mx-auto mb-10 opacity-90">
            We combine deep construction knowledge with sophisticated communication and administrative skills. We work collaboratively with attorneys, lenders, and other professionals to resolve issues efficiently. Our focus is always on outcomes rather than process.
          </p>
        </div>
      </div>

      {/* Impact Projects */}
      <div className="border-t border-[#EDE8E0] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading 
            eyebrow="Impact Projects" 
            title="Subject Matter Authorities" 
          />
          <div className="prose prose-lg max-w-3xl mx-auto mt-6 text-[var(--cb-text-muted)] text-[17px] leading-relaxed">
            <p>We are recognized as the subject matter authority in resolving complex construction challenges. Our reputation has been built on our ability to step into difficult situations and deliver clarity, leadership, and results. Through impact projects, we have demonstrated our capacity to solve problems that require high agency, deep expertise, and trusted judgment.</p>
          </div>
        </div>
      </div>

      {/* The Impact of Our Work */}
      <div className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading 
                eyebrow="The Impact of Our Work" 
                title="Restoring Momentum and Value" 
              />
              <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 text-[17px] leading-relaxed">
                <p>Helping clients navigate difficult situations is deeply rewarding. We leverage decades of experience across construction, relationships, and problem-solving to turn challenging projects into successful ones.</p>
                <p>By stepping in with authority, we help restore momentum, protect long-term value, and give owners the peace of mind they deserve.</p>
              </div>
            </div>
            <div>
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#EDE8E0]">
                <img 
                  src="/images/owners-representation/impact/impact.jpg" 
                  alt="Refined, professional image that conveys resolution and professionalism — a calm, well-executed project detail or thoughtful meeting setting" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[var(--cb-rich-cream)] py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="text-[var(--cb-gold)] tracking-[2.5px] text-sm mb-4">FOR COMPLEX SITUATIONS</div>
          <h2 className="font-serif text-4xl tracking-tight mb-6 text-[var(--cb-navy)]">Let's restore clarity and momentum to your project.</h2>
          <p className="max-w-md mx-auto text-[var(--cb-text-muted)] mb-8">We bring high-agency solutions to the most challenging situations. Reach out to discuss how we can help.</p>
          <ElegantButton href="/contact" variant="gold">Begin the Conversation</ElegantButton>
        </div>
      </div>
    </div>
  );
}
