import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BeforeAfterGallery } from "@/components/divisions/BeforeAfterGallery";
import { Metadata } from "next";

/**
 * LEGACY RESOLUTION — Dedicated Division Page
 * 
 * Ultra-luxury positioning: We step into complex and challenging situations
 * and deliver resolution with precision, accountability, and exceptional outcomes.
 * 
 * Design direction: Cinematic, generous, refined (Hilton LXR / Rosewood / Six Senses influence).
 * 
 * VIDEO MONTAGE PLACEHOLDER: Prominent section for edited content featuring
 * Frank Coppola in varied professional contexts (site visits, meetings, calls).
 */

export const metadata: Metadata = {
  title: "Legacy Resolution | Complex Project Resolution",
  description: "Coppola Brothers Legacy Resolution steps into challenging projects and delivers exceptional outcomes with precision and discretion for discerning clients.",
};

export default function LegacyResolutionPage() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      {/* =====================================================
          HERO — Clean, confident, professional
          ===================================================== */}
      <div className="relative bg-[var(--cb-navy)] text-white pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[var(--cb-red)] text-xs tracking-[4px] mb-4">A SPECIALIZED DIVISION OF COPPOLA BROTHERS</div>
          <h1 className="font-serif text-6xl md:text-7xl tracking-[-2.8px] mb-5">Legacy Resolution</h1>
          <p className="text-2xl text-white/90 max-w-lg mx-auto tracking-[-0.2px]">
            Resolution for complex situations.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Professional Positioning — Neutral, expert, trustworthy */}
        <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)]">
          <p className="text-xl leading-tight text-[var(--cb-text-primary)] tracking-[-0.2px]">
            We step into challenging projects — large or small — and deliver resolution with precision, accountability, and exceptional outcomes.
          </p>
          <p>
            When projects encounter significant obstacles, we bring the expertise, resources, and stewardship required to restore order, protect value, and achieve results that exceed expectations. Our approach is discreet, methodical, and relentlessly focused on the outcome.
          </p>
        </div>

        {/* The Commitment */}
        <div className="my-16 p-10 border border-[#EDE8E0] bg-white rounded-2xl">
          <div className="uppercase text-xs tracking-[3px] text-[var(--cb-red)] mb-2">OUR COMMITMENT</div>
          <div className="font-serif text-4xl tracking-tight text-balance">We do not walk away until the result is extraordinary.</div>
        </div>

        {/* =====================================================
            VIDEO MONTAGE PLACEHOLDER — Critical client request
            ===================================================== */}
        <div className="mt-20 mb-20">
          <SectionHeading 
            eyebrow="Direct from the Field" 
            title="How We Work" 
            description="Real insight into our process and approach."
            className="mb-8"
          />

          <div className="relative aspect-video bg-[#0A1628] rounded-3xl overflow-hidden border border-[#EDE8E0] flex items-center justify-center">
            {/* Elegant placeholder for the edited video montage */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.5px,transparent_1px)] bg-[length:4px_4px] opacity-10" />
            
            <div className="relative z-10 text-center px-8 max-w-2xl">
              <div className="inline-block px-4 py-1 text-[10px] tracking-[3px] border border-white/30 text-white/60 rounded-full mb-6">
                VIDEO CONTENT
              </div>
              <h3 className="font-serif text-white text-3xl md:text-4xl tracking-[-1px] mb-4">
                Edited Montage of Frank Coppola
              </h3>
              <p className="text-white/80 text-[15px] leading-relaxed mb-6">
                Real video content to be embedded here. Edited montage featuring Frank Coppola in social media clips, Zoom calls, and in-person meetings across varied professional settings and attire.
              </p>
              <div className="text-[10px] tracking-[2px] text-white/50">16:9 OR 21:9 CINEMATIC RATIO • HIGH PRODUCTION VALUE</div>
            </div>

            {/* Subtle play icon hint */}
            <div className="absolute bottom-8 right-8 w-14 h-14 rounded-full border border-white/30 flex items-center justify-center">
              <div className="w-0 h-0 border-l-[10px] border-l-white/80 border-y-[6px] border-y-transparent ml-0.5" />
            </div>
          </div>
          <p className="text-center text-xs tracking-widest text-[var(--cb-text-muted)] mt-3">REAL CLIENT-PROVIDED VIDEO TO BE ADDED</p>
        </div>

        {/* =====================================================
            THE RESOLUTION PROCESS — Professional and clear
            ===================================================== */}
        <div className="mt-8">
          <SectionHeading 
            eyebrow="The Legacy Resolution Process" 
            title="Precise. Discreet. Effective." 
          />
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              { step: "01", title: "Comprehensive Assessment", desc: "We conduct a thorough review of the current situation, identifying challenges, opportunities, and the clearest path to resolution." },
              { step: "02", title: "Strategic Stabilization", desc: "We bring immediate structure and clarity — protecting value, aligning stakeholders, and establishing a decisive plan forward." },
              { step: "03", title: "Exceptional Resolution", desc: "We execute with world-class teams and materials, delivering an outcome that restores confidence and often exceeds the original vision." },
            ].map((item) => (
              <div key={item.step} className="luxury-card p-8 rounded-2xl border border-[#EDE8E0]">
                <div className="font-mono text-[var(--cb-red)] text-sm mb-4">{item.step}</div>
                <div className="font-serif text-2xl tracking-tight mb-4">{item.title}</div>
                <p className="text-[var(--cb-text-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Before / After — Refined presentation */}
        <div className="mt-24">
          <SectionHeading 
            eyebrow="Real Transformations" 
            title="Resolution in Practice" 
            className="mb-8"
          />
          <BeforeAfterGallery />
        </div>
      </div>

      {/* Final CTA — Understated and professional */}
      <div className="bg-[var(--cb-navy)] text-white py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-sm tracking-[2.5px] text-white/50 mb-3">COMPLEX SITUATIONS REQUIRE EXCEPTIONAL STEWARDSHIP</p>
          <h2 className="font-serif text-5xl tracking-[-1.2px] mb-6">Let’s discuss your project.</h2>
          <p className="max-w-md mx-auto text-white/80 mb-8">A member of our team will respond personally within 24 hours.</p>
          <ElegantButton href="/contact" className="mx-auto">Begin the Conversation</ElegantButton>
        </div>
      </div>
    </div>
  );
}
