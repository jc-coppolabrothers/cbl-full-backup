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
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* The Standard We Keep / Meet the Team (Leadership) — moved from landing page */}
      <div className="mt-16 border-t border-[#EDE8E0] pt-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="uppercase tracking-[3.5px] text-xs text-[var(--cb-gold)] mb-3">OUR CIRCLE OF LEADERSHIP</div>
            <h2 className="font-serif text-5xl tracking-[-1.8px]">Experience that earns its place.</h2>
            <p className="text-[var(--cb-text-muted)] mt-4 max-w-md mx-auto">Our leadership team brings together deep experience in construction, development, capital markets and operations. We apply decades of discipline and discretion to every engagement, maintaining a consistent standard of excellence across all areas of our work.</p>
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

        </div>
      </div>
    </div>
  );
}
