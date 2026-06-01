# Coppola Brothers LLC — Website Project Plan v2 (Ultra-Luxury Refresh)

**Project:** CBLLC_Website_Build  
**Client:** Coppola Brothers LLC  
**Current Live Site:** https://coppolabrothersllc.com/  
**Target Aesthetic:** Hilton LXR + Rosewood Hotels + Six Senses (cinematic, minimalist, quiet global luxury)  
**Date:** 2026  
**Status:** Production-Ready Prototype — Major Rebrand Iteration

---

## 1. Executive Vision & Brand Positioning (Updated)

The website must feel like a $100M+ ultra-luxury hospitality and development brand — sleek, sexy, elegant, and cinematic. Quiet confidence. Generous whitespace. Full-screen video heroes. Refined typography. No "contractor" visual language whatsoever.

### Primary Visual References
- **Hilton LXR** (lxrhotels.com)
- **Rosewood Hotels** (rosewoodhotels.com)
- **Six Senses** (sixsenses.com)

### Supporting References
- Current live site (https://coppolabrothersllc.com/): Professional tone, real client testimonials, state licenses, contact/about style, social media presence.
- Existing prototype foundation (Kerzner-level restraint retained where it aligns).

### Core Positioning
"We solve the impossible elegantly."  
Stewards of legacy properties and complex situations for the world's most discerning clients.

---

## 2. Exact Brand Guidelines (Non-Negotiable)

### Primary Colors
- `--cb-red`: #C8102E (Pantone 186 C)
- `--cb-navy`: #041E42 (Pantone 282 C)
- Deep charcoal, warm cream (#FAF8F4), rich neutrals, subtle gold (#C5A46E)

### Typography
- **Headings / Display:** Playfair Display (production) or Elephant (when licensed)
- **Body / Navigation / UI:** Arial family / system-ui (strong, timeless)

### Logo Assets (Exact — Never Recreate)
- Saw blade icon: `public/logos/coppola-sawblade.png`
- Full wordmark: `public/logos/coppola-brothers-logo.png`

### Tone of Voice (Strict)
- Professional, neutral, first- or third-person.
- **Zero** accusatory or blame-oriented "you" language.
- Focus on expertise, solutions, trust, stewardship, and advantageous outcomes.
- Every piece of copy must read as quietly confident and world-class.

---

## 3. Critical Rebranding Decision (This Iteration)

**"Contractors Gone Wild" is fully retired.**

### Chosen Division Name
**Legacy Resolution**

- Short, elegant, powerful, and ownable.
- Perfectly captures stepping into complex/challenging situations and delivering resolution at the highest level.
- URL slug: `/legacy-resolution`
- Navigation label: **Legacy Resolution**

### Third Division (Confirmed)
**Ultra-Luxury Development** (label exactly as "Ultra-Luxury Development")

---

## 4. Final Navigation & Information Architecture

**Primary Navigation (exact order):**
Home | Legacy Resolution | Construction Management | Ultra-Luxury Development | About | Gallery | Contact

**Routes:**
- `/` — Homepage (long cinematic scroll with full-screen video hero)
- `/legacy-resolution` — Dedicated division page (formerly /contractors-gone-wild)
- `/construction-management`
- `/ultra-luxury-development`
- `/about`
- `/gallery`
- `/contact`

**Future stubs:** careers, press, individual project case studies.

---

## 5. Homepage Structure (Cinematic Long-Scroll Experience)

1. **Full-screen video hero** — Autoplay muted loop. Cinematic architectural/heritage footage. Elegant overlay with tagline + CTAs. (Heavy comments for real client video replacement.)
2. Positioning statement (one refined paragraph).
3. **Three Divisions Spotlight** — Large, generous, elegant cards with refined motion.
4. **Our Approach** — 4–5 steps with exceptional spacing and typography.
5. **Trust & Legacy** — Prominent display of licenses + curated testimonials (drawn from current live site, professionally toned) + key stats.
6. Gallery teaser.
7. Final understated CTA.

---

## 6. Legacy Resolution Page (Former Contractors Gone Wild)

**Positioning:** We step into complex and challenging situations — large or small — and deliver resolution and advantageous outcomes with precision and discretion.

**Key Elements:**
- Professional hero with clear division identity.
- **Prominent video montage placeholder** for edited content featuring Frank Coppola (social media clips, Zoom calls, in-person meetings across varied dress codes and settings). Clear note: "Real video content to be embedded here."
- The Resolution Process (3–4 elegant steps).
- Before/After transformations (tasteful, high-end).
- Strong but low-pressure contact CTA.
- No sensational language.

---

## 7. Other Division Pages

- **Construction Management** — Quiet mastery. Luxury renovations, historic preservation, repositioning. Refined with new tone.
- **Ultra-Luxury Development** — Global elite, branded residences, strategic hospitality partnerships. Cinematic and aspirational.

Both pages receive copy polish and visual refinement to match the new luxury standard.

---

## 8. About, Contact, Gallery

- **About:** Professional company story, founding principles, values. Prominent licenses section.
- **Contact:** Elegant, spacious, low-pressure form. Studio details + social links.
- **Gallery:** Curated, filterable by division. High-quality placeholders until real assets arrive.

---

## 9. Licenses (Exact — Display Prominently)

- FL C.B.C. #1263158
- FL C.R.C. #CCC1333895
- NJ H.I.C. #13VH01047400
- NC Lic. #83774

Locations: Footer, About page, Trust section on homepage, and Contact page.

---

## 10. Testimonials

Select and adapt 4–6 real testimonials from the current live site. Neutralize any residual casual language while preserving authenticity and voice. Present elegantly with attribution.

---

## 11. Social Media Links

Add refined social presence in Footer and Contact (Instagram, LinkedIn primary). Use actual handles once provided; elegant placeholders for prototype.

---

## 12. Asset Strategy (This Iteration)

**Video (Critical):**
- Homepage: High-quality public-domain or stock architectural video (4K preferred). Full-screen, muted, subtle cinematic treatment.
- Legacy Resolution page: Large 16:9 or 21:9 placeholder container with overlay instruction text for the Frank montage edit.

**Photography:** Continue using premium Unsplash/Pexels selections as placeholders. All must feel residential luxury / heritage / coastal modern.

**Real Asset Drop Zones:**
- `public/images/hero/` (video + stills)
- `public/images/gallery/{division}/`
- `public/images/before-after/`

All placeholders include clear `REAL VIDEO / REAL PHOTO — REPLACE BEFORE LAUNCH` comments.

---

## 13. Technology & Implementation Notes

- Stack remains: Next.js 15 App Router, TypeScript, Tailwind v4, shadcn/ui, framer-motion.
- No major new dependencies for this iteration.
- Video: Native `<video>` element (best performance). Comments for Vercel hosting or dedicated video CDN.
- Maintain all Supabase-ready stubs (contact API route, future leads table).
- Git: Clean history. Conventional commits.
- Vercel: Production-ready at all times.

---

## 14. Success Criteria (This Iteration)

- [ ] Feels like a true ultra-luxury hospitality/development brand (LXR/Rosewood/Six Senses level)
- [ ] "Legacy Resolution" used consistently and elegantly everywhere
- [ ] Zero accusatory or blame-oriented language in any copy
- [ ] Full-screen video hero on homepage with proper placeholder notes
- [ ] Video montage placeholder + exact instruction note on Legacy Resolution page
- [ ] Licenses, testimonials, and social links integrated professionally
- [ ] Navigation exactly matches approved order
- [ ] Generous whitespace, refined typography, and cinematic motion throughout
- [ ] Mobile experience is exceptional
- [ ] Exact logos and brand colors used without deviation
- [ ] Build succeeds cleanly; all links and metadata correct

---

## 15. Execution Phases (This Iteration)

**Phase 1 (Current):** Finalized plan + complete rebrand implementation (name, routes, all copy, video hero, new division page, trust elements).

**Phase 2:** Client supplies real video + photography assets → integration pass.

**Phase 3:** Supabase wiring + production form handling + analytics.

**Phase 4:** Lighthouse 95+ audit, accessibility pass, SEO finalization.

**Phase 5:** GitHub + Vercel production deployment + custom domain cutover + Squarespace redirect strategy.

---

**Document Owner:** Grok (xAI) + Joseph (Coppola Brothers LLC)  
**Last Major Update:** This file (v2 — Legacy Resolution + Ultra-Luxury video direction)

*This is the single source of truth for the current prototype iteration.*