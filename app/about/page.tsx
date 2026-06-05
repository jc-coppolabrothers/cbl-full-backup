import { SectionHeading } from "@/components/common/SectionHeading";
import { LICENSES } from "@/lib/constants";
import { Metadata } from "next";
import Link from "next/link";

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

        <p>Our three divisions — Owner's Representation, Construction Management, and Ultra-Luxury Development — exist because we have seen every kind of project encounter complexity, and we have learned exactly how to bring them to exceptional resolution at the highest level.</p>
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

      {/* The Standard We Keep / Meet the Team (Leadership) — moved from landing page */}
      <div className="mt-16 border-t border-[#EDE8E0] pt-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-3">OUR CIRCLE OF LEADERSHIP</div>
            <h2 className="font-serif text-5xl tracking-[-1.8px]">Experience that earns its place.</h2>
            <p className="text-[var(--cb-text-muted)] mt-4 max-w-md mx-auto">Our leadership team brings together deep experience in construction, development, capital markets, and operations. We apply decades of discipline and discretion to every engagement, maintaining a consistent standard of excellence across all areas of our work.</p>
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
                     Place leadership headshots in: public/images/team/
                     Suggested filenames: frank-coppola.jpg, paul-cronin.jpg, al-zichella.jpg, kan-devnani.jpg, gregory-stouffer.jpg */}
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
    </div>
  );
}
