import Link from "next/link";

export const metadata = {
  title: "Internal Review | Coppola Brothers LLC",
  description: "Nine distinct visual and tonal approaches for leadership review — June 2026",
};

const previews = [
  {
    number: "01",
    title: "The Quiet Edit",
    description: "Extreme minimalism with massive imagery and poetic restraint. Rosewood-level serenity.",
    href: "/preview-1",
  },
  {
    number: "02",
    title: "Light & Lineage",
    description: "Warm, textured, heritage-focused with soft golden light and intimate scale.",
    href: "/preview-2",
  },
  {
    number: "03",
    title: "The Coastal Standard",
    description: "Crisp, modern, oceanic luxury with strong architectural presence and horizontal flows.",
    href: "/preview-3",
  },
  {
    number: "04",
    title: "Mastery in Silence",
    description: "Rich materials and craft-focused with layered imagery and deep emotional resonance.",
    href: "/preview-4",
  },
  {
    number: "05",
    title: "Echoes & Evidence",
    description: "Gallery-like presentation of awards and legacy with refined, museological calm.",
    href: "/preview-5",
  },
  {
    number: "06",
    title: "The Art of Discretion",
    description: "Most atmospheric and cinematic. Poetic, conceptual, and emotionally powerful.",
    href: "/preview-6",
  },
  // Kerzner-Inspired Previews (New)
  {
    number: "K1",
    title: "The Quiet Command",
    description: "Kerzner-style with commanding yet serene presence. Fixed later sections with strong individual taglines and CTAs for Projects, Team, Awards, and Contact.",
    href: "/preview-kerzner-1",
  },
  {
    number: "K2",
    title: "Stewardship Reimagined",
    description: "Warmer, heritage-rich Kerzner approach. Layered visuals and horizontal treatments while maintaining the fixed later section order with unique branded copy.",
    href: "/preview-kerzner-2",
  },
  {
    number: "K3",
    title: "The Invisible Architecture",
    description: "Most atmospheric and poetic Kerzner execution. Elegant overlapping and atmospheric treatments with distinct taglines across all fixed later sections.",
    href: "/preview-kerzner-3",
  },
];

export default function LandingReviewPage() {
  return (
    <div className="bg-[var(--cb-rich-cream)] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <div className="text-center mb-16">
          <div className="uppercase tracking-[4px] text-xs text-[var(--cb-gold)] mb-3">INTERNAL LEADERSHIP REVIEW</div>
          <h1 className="font-serif text-6xl tracking-[-2.5px] mb-4">Coppola Brothers LLC</h1>
          <p className="text-xl text-[var(--cb-text-muted)] max-w-md mx-auto">
            Nine distinct visual and tonal explorations of our integrated platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {previews.map((preview) => (
            <Link
              key={preview.number}
              href={preview.href}
              className="group block rounded-3xl border border-[#EDE8E0] bg-white p-8 transition-all duration-300 hover:border-[var(--cb-gold)] hover:shadow-md"
            >
              <div className="flex items-baseline justify-between mb-6">
                <div className="text-[10px] tracking-[3px] text-[var(--cb-gold)] font-medium">
                  PREVIEW {preview.number}
                </div>
                <div className="text-[var(--cb-gold)] opacity-0 group-hover:opacity-100 transition-opacity text-lg">→</div>
              </div>

              <h3 className="font-serif text-3xl tracking-[-1px] mb-4 text-balance">
                {preview.title}
              </h3>
              <p className="text-[var(--cb-text-muted)] leading-relaxed text-[15px]">
                {preview.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-xs tracking-[2px] text-[var(--cb-text-muted)]">
            All previews share identical navigation and hero video experience.<br />
            For internal review only — June 2026
          </p>
        </div>
      </div>
    </div>
  );
}
