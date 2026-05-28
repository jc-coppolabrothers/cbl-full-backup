import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BeforeAfterGallery } from "@/components/divisions/BeforeAfterGallery";
import { Metadata } from "next";

/**
 * CONTRACTORS GONE WILD — Dedicated Division Page
 * 
 * Exact positioning per brand direction:
 * - Focused on jobs gone wrong
 * - Homeowners wronged by bad contractors
 * - We step into ANY situation (big or small) and create an advantageous outcome
 * - Bold, trustworthy tone with dramatic before/after
 * 
 * CRITICAL: This page must clearly link to the SEPARATE Contractors Gone Wild domain.
 * Update the URL below when the dedicated domain is live.
 */

export const metadata: Metadata = {
  title: "Contractors Gone Wild | Disaster Recovery & Transformation",
  description: "When contractors fail you, we step in. Coppola Brothers specializes in turning catastrophic construction disasters into extraordinary outcomes for discerning homeowners.",
};

export default function ContractorsGoneWildPage() {
  const CGW_DOMAIN = "https://contractorsgonewild.com"; // ← UPDATE THIS when the dedicated site/domain is ready

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-[var(--cb-navy)] text-white pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-[var(--cb-red)] text-xs tracking-[4px] mb-4">A SPECIALIZED DIVISION OF COPPOLA BROTHERS</div>
          <h1 className="font-serif text-6xl md:text-7xl tracking-[-2.5px] mb-5">Contractors Gone Wild</h1>
          <p className="text-2xl text-white/90 max-w-lg mx-auto">We fix what others break.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)]">
          <p className="text-xl leading-tight text-[var(--cb-text-primary)] tracking-[-0.2px]">
            You trusted the wrong people. The project spiraled. Money was lost. Your home — and your peace of mind — suffered.
          </p>
          <p>
            This is the reality we see far too often. At Contractors Gone Wild, we specialize in stepping into situations 
            that have gone catastrophically wrong — whether a $180,000 kitchen disaster or a $4.2M full-estate failure — 
            and delivering an outcome that exceeds what you originally hoped for.
          </p>
        </div>

        {/* The Promise */}
        <div className="my-16 p-10 border border-[#EDE8E0] bg-white rounded-2xl">
          <div className="uppercase text-xs tracking-[3px] text-[var(--cb-red)] mb-2">THE CGW PROMISE</div>
          <div className="font-serif text-4xl tracking-tight text-balance">We do not walk away until the result is extraordinary.</div>
        </div>

        {/* Before / After */}
        <SectionHeading 
          eyebrow="Real Transformations" 
          title="Before. After. Accountability." 
          className="mb-8"
        />
        <BeforeAfterGallery />

        {/* Process */}
        <div className="mt-20">
          <SectionHeading 
            eyebrow="The CGW Process" 
            title="Rapid. Decisive. Transformative." 
          />
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              { step: "01", title: "Emergency Assessment", desc: "We arrive within days. Full forensic review of what went wrong and what can be salvaged." },
              { step: "02", title: "Stabilization & Strategy", desc: "We stop the bleeding — financially, structurally, emotionally — and present a clear path forward." },
              { step: "03", title: "Complete Transformation", desc: "We deliver the home you deserved from the beginning. Often better than the original vision." },
            ].map((item) => (
              <div key={item.step} className="luxury-card p-8 rounded-2xl">
                <div className="font-mono text-[var(--cb-red)] text-sm mb-4">{item.step}</div>
                <div className="font-serif text-2xl tracking-tight mb-4">{item.title}</div>
                <p className="text-[var(--cb-text-muted)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CRITICAL SEPARATE DOMAIN CTA — Prominent and clear */}
      <div className="bg-[var(--cb-red)] py-12 text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[3px] text-sm text-white/70 mb-3">DEDICATED PLATFORM</div>
          <h3 className="font-serif text-4xl tracking-[-0.5px] mb-4">Visit ContractorsGoneWild.com</h3>
          <p className="text-white/90 mb-7 max-w-md mx-auto">
            For a dedicated experience focused exclusively on contractor disaster recovery, 
            visit our specialized platform.
          </p>
          <a 
            href={CGW_DOMAIN} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/60 hover:bg-white hover:text-[var(--cb-red)] transition px-8 py-3.5 text-sm tracking-widest font-medium"
          >
            GO TO CONTRACTORSGONEWILD.COM →
          </a>
          <p className="text-[10px] text-white/60 mt-4 tracking-widest">THIS LINK WILL BE UPDATED WHEN THE DEDICATED DOMAIN IS LIVE</p>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <p className="text-sm tracking-[2px] text-[var(--cb-text-muted)] mb-3">YOUR SITUATION IS NOT HOPELESS</p>
        <h2 className="font-serif text-5xl tracking-[-1px] mb-6">Tell us what happened.</h2>
        <ElegantButton href="/contact" variant="cgw" className="mx-auto">Speak with Our Recovery Team</ElegantButton>
      </div>
    </div>
  );
}
