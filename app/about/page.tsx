import { SectionHeading } from "@/components/common/SectionHeading";
import { LICENSES } from "@/lib/constants";
import { Metadata } from "next";

/**
 * ABOUT PAGE — Company story, values, quiet credibility.
 * Tone: Discreet, confident, heritage-focused.
 */

export const metadata: Metadata = {
  title: "About Coppola Brothers",
  description: "A legacy of uncompromising craft and quiet luxury. Learn the story behind Coppola Brothers LLC and the principles that guide every project.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <SectionHeading 
        eyebrow="Our Story" 
        title={
          <>
            Built on Craft.<br />
            Defined by Restraint.
          </>
        }
      />

      <div className="prose prose-xl mt-10 max-w-3xl text-[var(--cb-text-muted)]">
        <p>Coppola Brothers was founded on a simple but rare belief: the most extraordinary homes are not the loudest — they are the ones that feel inevitable.</p>
        
        <p>For nearly two decades we have worked with families, developers, and institutions who value discretion as highly as they value beauty and quality. We do not advertise. We do not chase volume. We build relationships that last generations.</p>

        <p>Our three divisions — Legacy Resolution, Construction Management, and Ultra-Luxury Development — exist because we have seen every kind of project encounter complexity, and we have learned exactly how to bring them to exceptional resolution at the highest level.</p>
      </div>

      <div className="mt-16 pt-10 border-t grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="font-semibold tracking-widest text-xs mb-3 text-[var(--cb-gold)]">THE FOUNDING PRINCIPLE</div>
          <div className="text-lg leading-tight">Do the work so well that the client never has to think about it again.</div>
        </div>
        <div className="md:col-span-2 text-[var(--cb-text-muted)]">
          We remain a private, family-led firm. Every project receives the direct attention of the principals. 
          This is not a model for scale. It is a model for excellence.
        </div>
      </div>

      {/* Licenses — Prominent and professional */}
      <div className="mt-16 pt-10 border-t">
        <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-4">LICENSED TO SERVE</div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-[var(--cb-text-muted)]">
          {LICENSES.map((lic, i) => <span key={i}>{lic}</span>)}
        </div>
      </div>
    </div>
  );
}
