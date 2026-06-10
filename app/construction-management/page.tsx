import { ElegantButton } from "@/components/common/ElegantButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Metadata } from "next";
import Link from "next/link";

/**
 * CONSTRUCTION MANAGEMENT — Dedicated Page
 * 
 * Visually engaging redesign with balanced imagery and refined copy.
 * Premium, elegant, sophisticated yet approachable luxury tone.
 * Exact content and structure as specified.
 * Mix of full-bleed hero, side-by-side image+text blocks for engagement, and card layouts.
 * Images use high-quality unsplash placeholders chosen to match guidance (active site, detail, completed, team).
 */

export const metadata: Metadata = {
  title: "Construction Management | Advisor & Contractor to the Owner",
  description: "Coppola Brothers provides construction management as your trusted advisor and contractor. Transparent, service-based partnerships for luxury residential remodeling and complex projects of the highest caliber.",
};

export default function ConstructionManagementPage() {
  return (
    <div className="bg-[var(--cb-rich-cream)]">
      {/* Hero / Opening Statement */}
      <div className="relative w-full text-white">
        {/* Full hero image shown without cropping */}
        <img 
          src="/images/construction-management/hero/main.jpg" 
          alt="Luxury waterfront home with pool and intracoastal waterway, full view of the property used for the Construction Management hero" 
          className="w-full h-auto" 
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/45" />
        {/* Text overlay brought up pt-175 from center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative max-w-5xl mx-auto px-6 pb-6 text-center -mt-175">
            <h1 className="cinzel-heading text-5xl md:text-6xl tracking-[-2.2px] mb-6 text-[var(--cb-gold)]">Construction Management</h1>
            <p className="max-w-3xl mx-auto text-xl md:text-2xl tracking-[-0.3px] text-white/95 text-balance text-center">
              We serve as a trusted extension of the owner’s team, bringing the perspective of an advisor and the accountability of a contractor. Our work is reserved for clients who expect extraordinary results and understand that true quality is delivered through experience, transparency and an unwavering attention to detail.
            </p>
          </div>
        </div>
      </div>

      {/* Our Model */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading 
              eyebrow="Our Model" 
              title="Transparency as Standard" 
            />
            <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 space-y-6 leading-relaxed">
              <p>
                Our engagements are built on a cost-plus foundation with complete open-book visibility. Every cost is documented, every schedule is shared in real time and every decision is made with the owner’s long-term interests at the center.
              </p>
              <p>
                We do not compete on the lowest price. We partner with a select group of discerning clients who value quality, reliability and peace of mind above all else. This approach allows us to deliver work of exceptional fit and finish while maintaining the clarity and trust that sophisticated clients expect.
              </p>
            </div>
          </div>
          <div>
            <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-sm border border-[#EDE8E0]">
              <img 
                src="/images/construction-management/model/detail.jpg" 
                alt="High-end interior detail during construction showing precision craftsmanship and organized jobsite" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Our Focus */}
      <div className="border-t border-[#EDE8E0] py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-sm border border-[#EDE8E0]">
                  <img 
                    src="/images/construction-management/focus/interior.jpg" 
                    alt="Completed historic renovation interior — sophisticated luxury residential space with timeless elegance" 
                    className="w-full h-auto" 
                  />
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <SectionHeading 
                eyebrow="Our Focus" 
                title="Luxury Residential Remodeling &amp; Complex Projects" 
              />
              <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 space-y-6 leading-relaxed">
                <p>
                  Our practice centers on luxury residential remodeling along with select complex commercial projects that demand exceptional levels of coordination and craftsmanship.
                </p>
                <p>
                  We are regularly sought after for sensitive historic restorations, full-scale transformations of landmark properties and sophisticated waterfront estates. We undertake distinctive projects such as luxury restaurants, breweries and other spaces that require a level of fit and finish well beyond standard construction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The Foundation */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading 
              eyebrow="The Foundation" 
              title="The Caliber of Our Team" 
            />
            <div className="prose prose-lg max-w-none text-[var(--cb-text-muted)] mt-6 space-y-6 leading-relaxed">
              <p>
                Our reputation is built on the strength and experience of the people who lead and execute every project. With decades of high-stakes work across demanding residential and commercial environments, our team brings judgment, discipline and a deep understanding of what it takes to deliver exceptional outcomes.
              </p>
              <p>
                We believe that the quality of the people behind the work matters as much as the work itself. This is why we place such importance on the experience and character of those who represent our firm on every project.
              </p>
            </div>
            <div className="mt-8">
              <Link 
                href="/about" 
                className="inline-flex items-center justify-center rounded-full border border-[var(--cb-navy)] px-8 py-3 text-sm tracking-[2px] hover:bg-[var(--cb-navy)] hover:text-white transition-colors"
              >
                MEET THE TEAM
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-sm border border-[#EDE8E0]">
              <img 
                src="/images/construction-management/foundation/team.jpg" 
                alt="Professional team of construction leaders in collaborative meeting on high-end project site" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* The Distinction */}
      <div className="border-t border-[#EDE8E0] py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading 
            eyebrow="The Distinction" 
            title="Why Clients Choose Us" 
            description="We have built our practice around a clear understanding of who we serve and how we serve them. Our clients are those who appreciate the difference between adequate construction and truly exceptional delivery."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: "Transparent Partnership",
                desc: "Our cost-plus structure provides full visibility into every cost, schedule and decision. There are no hidden margins and no surprises. This level of transparency creates a foundation of trust that allows owners to focus on the vision rather than the variables.",
              },
              {
                title: "Reputation & Judgement",
                desc: "Our team brings together deep experience across the most demanding residential and commercial projects. We are known for results, not volume. Every recommendation we make is informed by years of high-caliber work and a genuine commitment to protecting the owner’s interests.",
              },
              {
                title: "Enduring Value",
                desc: "Every choice we make is measured against long-term performance and legacy. We build relationships and projects that stand the test of time, because we understand that our clients are investing in more than a finished space. They are investing in peace of mind and lasting quality.",
              },
            ].map((item, index) => (
              <div key={index} className="luxury-card p-9 rounded-2xl border border-[#EDE8E0]">
                <div className="font-serif text-2xl tracking-tight mb-5">{item.title}</div>
                <p className="text-[var(--cb-text-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Optional image for distinction */}
          <div className="mt-12">
            <div className="aspect-[28/15] rounded-2xl overflow-hidden shadow-sm border border-[#EDE8E0]">
              <img 
                src="/images/construction-management/distinction/quality.jpg" 
                alt="Completed high-end residential project reflecting timeless quality and enduring craftsmanship" 
                className="w-full h-full object-cover object-center" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-[var(--cb-rich-cream)] py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="uppercase tracking-[3px] text-xs text-[var(--cb-gold)] mb-3">FOR PROJECTS OF CONSEQUENCE</div>
          <h2 className="text-5xl tracking-[-1.2px] mb-6 text-[var(--cb-navy)]">Let's explore what's possible when experience, discretion and ambition align.</h2>
          <p className="max-w-md mx-auto text-[var(--cb-text-muted)] mb-10">
            We are selective in the work we undertake. If you are seeking a true partner who shares your commitment to quality, transparency and exceptional outcomes, we invite you to reach out.
          </p>
          <ElegantButton href="/contact" variant="gold">Begin the Conversation</ElegantButton>
        </div>
      </div>
    </div>
  );
}
