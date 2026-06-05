/**
 * Coppola Brothers LLC — Brand Constants & Site Configuration
 * Single source of truth for navigation, colors, division content, and metadata.
 * 
 * This file reflects the Ultra-Luxury 2026 refresh:
 * - Division formerly known as "Legacy Resolution" is now "Owner's Representation"
 * - All copy is professional, neutral, and free of accusatory language
 * - Design direction: Hilton LXR / Rosewood Hotels / Six Senses cinematic luxury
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
  { href: "/owners-representation", label: "Owner's Representation" },
  { href: "/construction-management", label: "Construction Management" },
  { href: "/ultra-luxury-development", label: "Ultra-Luxury Development" },
  { href: "/about", label: "Meet the Team" },
  { href: "/our-reputation", label: "Our Reputation" },
] as const;

export type Division = typeof DIVISIONS[number];

export const DIVISIONS = [
  {
    id: "cm",
    slug: "construction-management",
    title: "Construction Management",
    shortTitle: "Construction Management",
    subtitle: "Mastery in every detail.",
    description: "Luxury home renovations, complete renovations, historic preservations, and thoughtful repositioning executed with obsessive precision and craftsmanship.",
    longDescription: "From historic estates to contemporary sanctuaries, we deliver renovations of uncompromising quality. Every material, every joint, every finish — considered with care.",
    href: "/construction-management",
    accent: BRAND.primaryNavy,
    ctaLabel: "Discuss Your Project",
  },
  {
    id: "ultra-luxury",
    slug: "ultra-luxury-development",
    title: "Ultra-Luxury Development",
    shortTitle: "Ultra-Luxury Development",
    subtitle: "Global vision. Quiet luxury.",
    description: "We develop extraordinary branded residences and private estates through strategic partnerships with the world’s most prestigious hospitality brands on the most exclusive coastlines.",
    longDescription: "Completely obsessed with understated elegance and refinement. We create enduring value for the global elite through exceptional development and branded residential experiences.",
    href: "/ultra-luxury-development",
    accent: BRAND.gold,
    ctaLabel: "Explore the Vision",
  },
  {
    id: "owners",
    slug: "owners-representation",
    title: "Owner's Representation",
    shortTitle: "Owner's Representation",
    subtitle: "Trusted advisory for complex situations.",
    description: "We step in when projects lose direction, bringing clarity, authority, and the expertise needed to restore momentum and protect value.",
    longDescription: "We act as a single point of contact for owners, ensuring their vision is realized. Whether a project has gone off course or requires specialized oversight, we bring high-agency problem-solving to complex situations.",
    href: "/owners-representation",
    accent: BRAND.primaryRed,
    ctaLabel: "Discuss Your Project",
  },
] as const;

export const CONTACT_INFO = {
  email: "info@coppolabrothersllc.com",
  phone: "(908) 566-7262",
  address: "Palm Beach, Florida",
  hours: "By Appointment Only",
} as const;

// Exact state licenses (display prominently across the site)
export const LICENSES = [
  "FL C.B.C. #1263158",
  "FL C.R.C. #CCC1333895",
  "NJ H.I.C. #13VH01047400",
  "NC Lic. #83774",
] as const;

// Social links (refined placement in footer and contact)
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/coppolabrothers" }, // Update with real handle
  { label: "LinkedIn", href: "https://linkedin.com/company/coppola-brothers-llc" }, // Update with real
] as const;

// SEO & Social (update these with real values)
export const SEO = {
  title: "Coppola Brothers LLC | Ultra-Luxury Construction & Development",
  description: "Understated elegance. Exceptional outcomes. Coppola Brothers delivers transformative construction management, resolution for complex projects, and ultra-luxury development for the global elite.",
  ogImage: "/images/hero/og-image.jpg", // Create this later
} as const;
