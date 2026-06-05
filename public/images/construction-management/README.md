# Construction Management Page Images

This folder is the dedicated location for all images used on the `/construction-management` page.

## Folder Structure

- `hero/` — Hero section (large, cinematic)
- `model/` — "Our Model" section
- `focus/` — "Our Focus" section
- `foundation/` — "The Foundation" (team) section
- `distinction/` — "The Distinction" section (optional supporting image)

## Exact Image Slots & Guidance (from current page design)

### 1. Hero
**Path:** `hero/main.jpg` (or hero/hero.jpg)

**Guidance:** Refined, professional photograph of a high-end active construction site with team members present. Cinematic, well-lit, sophisticated feel — no hard hats in a messy way; elegant site with visible care and professionalism.

**Hero image positioning note:** The hero section height is now `h-[90vh]` (increased from 75vh for significantly more vertical room) with `background-position: 50% 65%`. This is tuned so you can see both the top of the house/structure and the intracoastal/water at the bottom in a single view.

When preparing/framing your photo:
- Place the upper part of the house or roofline toward the top third of the image.
- Keep the intracoastal waterway or lower landscape/water elements in the lower third.
- The taller hero + 65% position will keep both visible in the area above the text overlay.

**Recommended specs:**
- 2400px+ wide
- 16:9 or 21:9 aspect (hero treatment)
- High quality, properly compressed

### 2. Our Model (Transparency as Standard)
**Path:** `model/detail.jpg`

**Guidance:** Clean, professional image of a project in progress showing attention to detail — high-end interior detail or well-organized jobsite.

**Recommended specs:**
- 1600px+ wide
- 16:10 aspect

### 3. Our Focus (Luxury Residential Remodeling & Complex Projects)
**Path:** `focus/interior.jpg`

**Guidance:** High-quality photograph of a completed historic renovation or sophisticated luxury residential interior.

**Recommended specs:**
- 1600px+ wide
- 16:10 aspect

### 4. The Foundation (The Caliber of Our Team)
**Path:** `foundation/team.jpg`

**Guidance:** Professional, warm photograph of key team members in a collaborative setting (boardroom or jobsite meeting).

**Recommended specs:**
- 1600px+ wide
- 16:10 aspect

### 5. The Distinction (optional supporting image)
**Path:** `distinction/quality.jpg`

**Guidance:** Refined image of a completed project that reflects enduring quality and timeless craftsmanship.

**Recommended specs:**
- 2400px+ wide
- 21:9 or wide landscape

## How to Use These Images

1. Place your final high-resolution images in the correct subfolders using the names above (or update the filenames in the page component).
2. In `app/construction-management/page.tsx`, the images are referenced as:
   - `/images/construction-management/hero/main.jpg`
   - etc.
3. Update the `alt` attributes with accurate, descriptive alt text for accessibility.
4. For production, consider converting to WebP + fallback JPG for performance (Next.js Image component can handle this automatically if you import the files).

## Current State (Prototype)

The page currently references these local paths (after placeholder setup). Replace the actual image files before launch.

**Do not hotlink external images in production.**

---

**Owner:** Joseph / Coppola Brothers LLC  
**Page:** `/construction-management`  
**Last updated:** 2026 (per recent redesign for visual engagement and balanced imagery)

Replace list (search the page component for "construction-management" image paths):
- Hero
- Our Model detail
- Our Focus interior
- The Foundation team
- The Distinction quality (optional)

This structure keeps all CM-specific assets organized and easy to swap.