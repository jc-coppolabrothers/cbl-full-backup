# Coppola Brothers LLC — Website Project Plan & Architecture

**Project:** CBLLC_Website_Build  
**Client:** Coppola Brothers LLC  
**Domain Transition:** Current Squarespace site → Next.js 15 production site (future Vercel + custom domain)  
**Date:** 2026  
**Status:** Prototype (Production-Ready Foundation)

---

## 1. Executive Vision & Brand Positioning

The website must communicate **ultra-luxury, understated global elegance** — never "contractor" aesthetics.

### Core References
- **Primary Inspiration:** Kerzner International (www.kerzner.com) — cinematic hero imagery, generous whitespace, refined minimalist navigation, premium typography, quiet confidence.
- **Secondary:** Palm Beach County ultra-luxury builders + Venezuelan developer Boll Lustrous — clean lines, timeless refinement, sophisticated restraint.
- **Target Audience:** Global elite, high-net-worth individuals, private clients, hospitality developers, and discerning homeowners who have been failed by previous contractors.

### Brand Pillars
- Quiet luxury & timeless refinement
- Trust through proven outcomes (especially Contractors Gone Wild)
- Obsessive attention to detail
- Strategic global partnerships (Ultra-Luxury Development division)

---

## 2. Exact Brand Guidelines (Non-Negotiable)

### Primary Colors
```css
--primary-red: #C8102E;      /* Pantone 186 C */
--primary-navy: #041E42;     /* Pantone 282 C */
```

### Supporting Palette (Ultra-Luxury)
- Deep Charcoal: #1A1A1A / #2C2C2C
- Warm Neutral: #F5F2ED (cream/off-white)
- Rich Cream: #FAF8F4
- Subtle Gold Accent: #C5A46E (use sparingly for CTAs, dividers, hover states)
- Text Primary: #111111
- Text Muted: #4A4A4A

### Typography
- **Headings / Logo / Display:** Premium serif — "Elephant" or closest web match
  - Recommended production: **Playfair Display** (Google Font) or **Cormorant Garamond** for ultra-elegance
  - Fallback: Georgia / "Playfair Display", serif
- **Body / Navigation / UI:** Arial / system-ui / Arial Black for strong headlines
  - Primary: `font-family: Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
  - Headlines in body: `Arial Black` or `font-weight: 800`

**Note on Elephant:** Elephant is a paid desktop font. We use Playfair Display as the closest free high-end alternative with excellent tracking and elegance. Local font files can be added later.

### Logo Assets (Provided)
- Saw blade icon: `public/logos/coppola-sawblade.png`
- Full wordmark/logo: `public/logos/coppola-brothers-logo.png`

**Current files in workspace:**
- `public/logos/26364 saw blade coppola brothers.png`
- `public/logos/Coppola Brothers ONLY 2026.05.26.jpg`

**Action:** Script/plan will copy + rename these to canonical names. Add elegant SVG fallback versions for crisp rendering at all sizes.

### Tone of Voice
- Confident but never arrogant
- Warm, trustworthy, discreet
- "We solve impossible situations elegantly"
- For CGW division: More direct, bold, "We make it right"

---

## 3. Site Structure & Information Architecture

### Primary Navigation (Exact Order)
Home | Contractors Gone Wild | Construction Management | Ultra-Luxury Development | About | Gallery | Contact

### Routes (App Router)

```
/                              → Homepage (hero + three divisions spotlight)
/contractors-gone-wild         → Dedicated division page (links to separate domain)
/construction-management       → Luxury renovations, historic, repositioning
/ultra-luxury-development     → Ultra-Luxury Development
/about                         → Company story, leadership, values
/gallery                       → Curated project imagery (filterable by division)
/contact                       → Elegant contact form + studio details
```

**Future pages (commented/stubbed):**
- /careers
- /press
- /projects/[slug] (individual case studies)

### Three Core Division Pages — Exact Content Focus

#### 1. Contractors Gone Wild (`/contractors-gone-wild`)
- **Positioning:** "We step into disasters — large or small — and create an advantageous outcome."
- **Audience:** Homeowners wronged by bad contractors.
- **Tone:** Bold, trustworthy, dramatic.
- **Key Elements:**
  - Dramatic before/after gallery (hero failure → elegant resolution)
  - "The CGW Process" (rapid assessment → stabilization → luxury outcome)
  - Strong CTA: "Tell us about your situation" → Contact or separate form
  - **Critical:** Prominent, clear link/button to the **separate Contractors Gone Wild domain** (placeholder: `https://contractorsgonewild.com` — update when known)
  - Testimonial-style stories (anonymized or placeholder)

#### 2. Construction Management (`/construction-management`)
- **Positioning:** Master builders for the discerning.
- **Services:**
  - Luxury home renovations
  - Complete renovations (gut-to-finish)
  - Historic preservations
  - Luxury repositioning (adaptive reuse)
- **Tone:** Quiet confidence, craftsmanship, heritage.
- **Visuals:** Warm, detailed interior/exterior shots of high-end homes.

#### 3. Ultra-Luxury Development (`/ultra-luxury-development`)
- **Positioning:** "Completely obsessed with understated elegance and refinement. Catering to the global elite through strategic partnerships with the world’s most prestigious hospitality brands on the most exotic, exclusive, and luxurious coastlines."
- **Focus:** Ultra-luxury real estate development.
- **Aspirational references:** Kerzner (Atlantis, One&Only), Aman, Four Seasons Private Residences, etc.
- **Visual language:** Cinematic coastal, desert, and island architecture. Private villas, branded residences.

---

## 4. Detailed Folder Structure (Final)

```
CBLLC_Website_Build/
├── app/                              # Next.js 15 App Router
│   ├── layout.tsx                    # Root layout + metadata + fonts
│   ├── page.tsx                      # Homepage
│   ├── globals.css                   # All Tailwind + custom luxury styles
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── contractors-gone-wild/
│   │   └── page.tsx
│   ├── construction-management/
│   │   └── page.tsx
│   ├── ultra-luxury-development/
│   │   └── page.tsx
│   ├── gallery/
│   │   └── page.tsx
│   └── api/                          # Future route handlers (Supabase stubs)
│       └── contact/
│           └── route.ts              # Placeholder for form submission
│
├── components/                       # Reusable UI (shadcn + custom)
│   ├── ui/                           # shadcn/ui primitives (Button, Sheet, Dialog, etc.)
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── Divisions.tsx             # Three division spotlight cards
│   │   ├── TrustBar.tsx
│   │   └── CinematicIntro.tsx
│   ├── divisions/
│   │   ├── DivisionHero.tsx
│   │   ├── BeforeAfterGallery.tsx    # For CGW
│   │   ├── ProcessSteps.tsx
│   │   └── ServiceGrid.tsx
│   ├── gallery/
│   │   └── ProjectGallery.tsx
│   ├── contact/
│   │   └── ContactForm.tsx
│   └── common/
│       ├── Logo.tsx
│       ├── ElegantButton.tsx
│       ├── SectionHeading.tsx
│       └── ImageWithCaption.tsx
│
├── lib/
│   ├── utils.ts                      # cn() + helpers (from shadcn)
│   └── constants.ts                  # Brand colors, nav links, division data
│
├── public/
│   ├── logos/
│   │   ├── coppola-sawblade.png      # Canonical (will copy from provided)
│   │   ├── coppola-brothers-logo.png # Canonical full logo
│   │   └── README.md                 # Asset replacement instructions
│   ├── images/
│   │   ├── hero/                     # Cinematic hero images
│   │   ├── divisions/
│   │   ├── before-after/
│   │   ├── gallery/
│   │   └── placeholders/
│   │       └── README.md             # High-end stock sources used
│   └── favicon/                      # Generated + logo-based
│
├── styles/                           # Future CSS modules or additional (keep minimal)
├── docs/                             # Internal docs (this PLAN + future)
├── .env.example
├── .env.local                        # Gitignored
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components.json                   # shadcn config
├── vercel.json
├── package.json
└── README.md                         # Developer + deployment guide
```

---

## 5. Technology Stack & Tooling (Exact)

- **Framework:** Next.js 15.2+ (App Router, React 19, Turbopack)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4
- **UI Library:** shadcn/ui (new-york or default style — luxury minimal)
- **Icons:** Lucide-react (premium line weight)
- **Animations:** framer-motion (subtle, expensive feel — scroll-triggered reveals, hover lifts)
- **Forms:** react-hook-form + zod (validation)
- **Future Backend:** Supabase (Auth, Database, Storage, Edge Functions) — **all integration points pre-commented**
- **Deployment:** Vercel (optimized)
- **SEO:** Next.js Metadata API, JSON-LD structured data, sitemap.xml, robots.txt
- **Performance:** Image optimization (next/image), font preloading, critical CSS

**Optional production additions (future PRs):**
- next-themes (dark mode? — probably not for ultra-luxury brand)
- @vercel/analytics
- Resend or Postmark for contact emails

---

## 6. Component & Page Breakdown

### Core Components (Priority)
1. **Logo** — Handles both sawblade icon + full logo with proper sizing
2. **Navbar** — Elegant, transparent on hero → solid on scroll. Desktop + mobile sheet
3. **Footer** — Minimal, with three division links + legal + subtle logo
4. **ElegantButton** — Custom wrapper around shadcn Button with gold accent + serif tracking
5. **DivisionCard** — Large, cinematic cards for homepage spotlight
6. **BeforeAfter** — Interactive comparison for CGW (slider or side-by-side with labels)
7. **ContactForm** — Beautiful, accessible, with loading + success states
8. **SectionHeading** — Consistent typography treatment with subtle gold underline accent

### Homepage Sections (Exact Flow)
1. **Cinematic Hero** — Full viewport, background image (luxury estate or dramatic renovation), overlay with logo + tagline + primary CTA buttons to all three divisions
2. **Introduction** — One paragraph of quiet luxury positioning
3. **Three Divisions Spotlight** — Large horizontal or 3-col grid cards with icons, short description, "Explore →"
4. **Signature Approach** — "How we work" (4-5 elegant steps)
5. **Trust / Recognition** — Placeholder for awards, press mentions, key stats (years, projects, countries)
6. **Featured in Gallery** — 6-8 image teaser → link to full gallery
7. **Final CTA** — "Begin a conversation" → Contact

---

## 7. Image Strategy (Prototype)

**Until real photography is supplied:**

Use high-resolution, royalty-free architectural photography from:
- Unsplash (search: "luxury villa interior", "modern tropical architecture", "historic renovation detail")
- Pexels
- Pixabay (high-end selections only)

**Guidelines for selection:**
- No people (or very discreet background figures)
- Natural light, rich textures, calm palettes
- Avoid bright commercial "before" photos
- For CGW "Before": Show distressed/poorly finished spaces (tastefully)
- For CGW "After": Show the same space transformed to ultra-luxury

**All placeholder images must include:**
- A small caption with source + license note (visible on hover or in a docs file)
- Alt text that is descriptive and SEO-rich

**Real asset drop locations:**
- `/public/images/hero/hero-main.jpg`
- Division-specific folders
- Gallery organized by `/public/images/gallery/{division-slug}/`

---

## 8. Supabase Integration Plan (Future Phase — Placeholders Only)

**Files that will contain detailed comments:**
- `app/api/contact/route.ts`
- `lib/supabase/client.ts` (create later)
- `lib/supabase/server.ts`
- Auth-related components (ContactForm, future login for client portal)
- Storage: For future project image uploads / client document submission

**Planned tables (commented in docs):**
- `leads` (contact form + CGW inquiries)
- `projects`
- `testimonials`
- `gallery_images` (with metadata)

**Auth use cases (future):**
- Private client dashboard
- Contractor partner portal
- Admin CMS for gallery

**Current prototype state:** All forms submit to console + show beautiful success UI. API route is stubbed with TODO comments exactly where Supabase insert + email trigger will go.

---

## 9. GitHub + Vercel Deployment Workflow

### Git Strategy
- Main branch protected
- Feature branches: `feat/hero-cinematic`, `feat/cgw-page`, etc.
- Conventional commits

### Vercel Configuration
- `vercel.json` with:
  - Clean rewrites if needed
  - Headers for security + caching
  - Image optimization settings
- Environment variables documented in `.env.example`

### Domain Transition Plan (Future)
1. Build & verify on Vercel preview
2. Point Squarespace domain or add new domain
3. 301 redirects from old Squarespace URLs (map needed from client)
4. Update Squarespace to "Coming Soon — New Site" or park temporarily

---

## 10. Development Phases (This Execution)

**Phase 1 (Current):** Full project plan + complete Next.js 15 foundation with all pages, luxury styling, navigation, and placeholder content.

**Phase 2:** Real photography integration + content refinement + before/after assets.

**Phase 3:** Supabase wiring + real form handling + analytics.

**Phase 4:** SEO polish, performance audit (Lighthouse 95+), accessibility (WCAG AA).

**Phase 5:** GitHub repo + Vercel production deployment + custom domain cutover.

---

## 11. Success Criteria (Production-Ready Prototype)

- [ ] Feels like a $50M+ ultra-luxury development company (Kerzner-level)
- [ ] Zero "contractor website" visual language
- [ ] All three divisions clearly differentiated and compelling
- [ ] Mobile experience is exceptional (most HNW users browse on iPhone)
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 95
- [ ] Contact form works beautifully (even if stubbed)
- [ ] All brand colors, fonts, and logo usage exact
- [ ] Clean, commented code ready for Supabase handoff
- [ ] One-command Vercel deploy works

---

## 12. Immediate Next Steps After This Plan

1. User reviews and approves this PLAN.md
2. Execute initialization of Next.js 15 in this exact folder
3. Asset preparation (logo rename + elegant SVG fallbacks)
4. Build in strict order: Layout → Navbar/Footer → Homepage → Division pages
5. Git init + first commit
6. Walkthrough + handoff

---

**Document Owner:** Grok (xAI) + Joseph (Coppola Brothers LLC)  
**Last Updated:** See git history

---

*This plan is the single source of truth for the prototype build. Any deviation requires explicit update to this document.*
