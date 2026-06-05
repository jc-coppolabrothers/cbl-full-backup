import Link from "next/link";
import { Logo } from "@/components/common/Logo";
import { BRAND, DIVISIONS, CONTACT_INFO, SOCIAL_LINKS, LICENSES } from "@/lib/constants";

/**
 * Minimal, refined footer.
 * Quiet presence — never cluttered.
 * 
 * FUTURE: Add newsletter signup + Supabase form handling here.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--cb-navy)] text-[var(--cb-text-light)] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12 border-b border-white/15 pb-14">
          {/* Brand */}
          <div className="md:col-span-5">
            <Logo variant="full" className="mb-6" />
            <p className="max-w-md text-white/70 text-[15px] leading-relaxed tracking-[-0.1px]">
              Understated elegance. Exceptional outcomes. <br className="hidden sm:block" />
              Serving the most discerning clients across the globe.
            </p>
          </div>

          {/* Divisions */}
          <div className="md:col-span-4">
            <div className="uppercase tracking-[2px] text-xs mb-4 text-white/50">The Work</div>
            <ul className="space-y-2.5 text-[15px]">
              {DIVISIONS.map((division) => (
                <li key={division.id}>
                  <Link 
                    href={division.href} 
                    className="hover:text-[var(--cb-gold)] transition-colors"
                  >
                    {division.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation + Contact */}
          <div className="md:col-span-3">
            <div className="uppercase tracking-[2px] text-xs mb-4 text-white/50">Explore</div>
            <ul className="space-y-2.5 text-[15px] mb-8">
              <li>
                <Link href="/construction-management" className="hover:text-[var(--cb-gold)] transition-colors">
                  Construction Management
                </Link>
              </li>
              <li>
                <Link href="/ultra-luxury-development" className="hover:text-[var(--cb-gold)] transition-colors">
                  Ultra-Luxury Development
                </Link>
              </li>
              <li>
                <Link href="/owners-representation" className="hover:text-[var(--cb-gold)] transition-colors">
                  Owner's Representation
                </Link>
              </li>
              <li>
                <Link href="/our-reputation" className="hover:text-[var(--cb-gold)] transition-colors">
                  Our Reputation
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--cb-gold)] transition-colors">
                  Meet the Team
                </Link>
              </li>
            </ul>

            <a 
              href={`mailto:${CONTACT_INFO.email}`}
              className="block text-[15px] hover:text-[var(--cb-gold)] transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
            <div className="text-white/60 text-sm mt-1">{CONTACT_INFO.address}</div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 text-xs tracking-widest text-white/50">
          <div>
            © {currentYear} {BRAND.name}. All Rights Reserved.
          </div>

          {/* Social Links + Licenses */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[10px] tracking-[1.5px]">
            {SOCIAL_LINKS.map((social, i) => (
              <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors">
                {social.label}
              </a>
            ))}
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="text-white/40">{LICENSES[0]} • {LICENSES[1]}</span>
          </div>

          <div className="flex gap-x-6">
            <Link href="/contact" className="hover:text-white/80 transition-colors">Privacy</Link>
            <Link href="/contact" className="hover:text-white/80 transition-colors">Legal</Link>
          </div>

          <div className="text-[10px] text-white/40 hidden lg:block">A PROTOTYPE — FOR INTERNAL REVIEW</div>
        </div>
      </div>
    </footer>
  );
}
