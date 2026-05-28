/**
 * Coppola Brothers LLC — Brand Constants & Site Configuration
 * Single source of truth for navigation, colors, division content, and metadata.
 * 
 * FUTURE: Move dynamic content (testimonials, gallery) to Supabase.
 */

export const BRAND = {
  name: "Coppola Brothers LLC",
  shortName: "Coppola Brothers",
  tagline: "Understated Elegance. Timeless Craftsmanship.",
  primaryRed: "#C8102E",      // Pantone 186 C
  primaryNavy: "#041E42",     // Pantone 282 C
  charcoal: "#1A1A1A",
  warmNeutral: "#F5F2ED",
  richCream: "#FAF8F4",
  gold: "#C5A46E",
  textPrimary: "#111111",
  textMuted: "#4A4A4A",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/contractors-gone-wild", label: "Contractors Gone Wild" },
  { href: "/construction-management", label: "Construction Management" },
  { href: "/ultra-luxury-development", label: "Ultra-Luxury Development" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
] as const;

export type Division = typeof DIVISIONS[number];

export const DIVISIONS = [
  {
    id: "cgw",
    slug: "contractors-gone-wild",
    title: "Contractors Gone Wild",
    shortTitle: "Contractors Gone Wild",
    subtitle: "We fix what others break.",
    description: "Focused on jobs that have gone wrong. We step into any situation — big or small — and create an advantageous outcome for homeowners who have been wronged by bad contractors.",
    longDescription: "When a project spirals out of control, we are the team that restores order, quality, and your peace of mind. Dramatic transformations. Unwavering accountability.",
    href: "/contractors-gone-wild",
    accent: BRAND.primaryRed,
    ctaLabel: "Begin Your Recovery",
  },
  {
    id: "cm",
    slug: "construction-management",
    title: "Construction Management",
    shortTitle: "Construction Management",
    subtitle: "Mastery in every detail.",
    description: "Luxury home renovations, complete renovations, historic preservations, and luxury repositioning executed with obsessive precision.",
    longDescription: "From historic estates to contemporary sanctuaries, we deliver renovations of uncompromising quality. Every material, every joint, every finish — considered.",
    href: "/construction-management",
    accent: BRAND.primaryNavy,
    ctaLabel: "Discuss Your Project",
  },
  {
    id: "ultra-luxury",
    slug: "ultra-luxury-development",
    title: "Coppola Brothers Ultra-Luxury Development",
    shortTitle: "Ultra-Luxury Development",
    subtitle: "Ultra-Luxury Development.",
    description: "Completely obsessed with understated elegance and refinement. Catering to the global elite through strategic partnerships with the world’s most prestigious hospitality brands.",
    longDescription: "We develop extraordinary branded residences and private estates on the most exclusive coastlines. Quiet luxury at the highest level.",
    href: "/ultra-luxury-development",
    accent: BRAND.gold,
    ctaLabel: "Explore the Vision",
  },
] as const;

export const CONTACT_INFO = {
  email: "studio@coppolabrothers.com",
  phone: "+1 (561) 555-0182", // Placeholder — update with real
  address: "Palm Beach, Florida",
  hours: "By Appointment Only",
} as const;

// SEO & Social (update these with real values)
export const SEO = {
  title: "Coppola Brothers LLC | Ultra-Luxury Construction & Development",
  description: "Understated elegance. Exceptional craft. Coppola Brothers delivers transformative construction management, disaster recovery, and ultra-luxury development for the global elite.",
  ogImage: "/images/hero/og-image.jpg", // Create this later
} as const;
