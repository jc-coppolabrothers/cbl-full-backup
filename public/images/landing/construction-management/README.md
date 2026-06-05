# Landing Page — Construction Management Section

This folder holds the background image specifically for the Construction Management teaser section on the homepage (`app/page.tsx`).

This is the full-bleed image with dark gradient overlay and centered white text that introduces the Construction Management division on the landing page.

## File to Place Here

Place your image at:

`public/images/landing/construction-management/hero.jpg`

The page is configured (after this update) to use:
```tsx
<img src="/images/landing/construction-management/hero.jpg" ... />
```

## Exact Image Guidance (from the current implementation)

> Elegant restored historic mansion in soft morning mist, refined stone and wood details, lush gardens, timeless and serene, Kerzner-inspired, no people.

Additional direction for this treatment:
- Calm, sophisticated, high-end residential or estate setting that communicates "protected value" and timeless quality.
- Soft natural light preferred (morning mist, golden hour, or gentle overcast).
- Rich textures: stone, wood, plaster, landscaping — nothing industrial or active construction.
- No (or very discreet) people.
- Should work beautifully under a dark gradient overlay with white text on top.
- Timeless and understated rather than flashy.

## Recommended Specifications

- **Resolution**: 2400px+ wide (3000px+ ideal for retina/ large screens)
- **Aspect / Framing**: Wide landscape. The image is used with `object-cover` on a full-width section. Center the most important architectural/landscape elements vertically and horizontally as the overlay text sits in the middle.
- **Format**: High-quality JPG (85–92 quality). Optimize with ImageOptim, Squoosh, or similar after placing.
- **File size target**: Under ~600–800KB for good performance.

## How to Swap / Update

1. Drop your final photo into this folder named exactly `hero.jpg`.
2. (Optional) Improve the `alt` attribute in `app/page.tsx` to describe the actual scene in your photo.
3. The rest of the styling (overlay, text positioning, button) stays the same.

## Separation of Concerns

- **This folder** (`/images/landing/construction-management/`) = only for the homepage teaser/landing section.
- **Dedicated page images** live in `/images/construction-management/` (with its own hero/, model/, focus/, etc. subfolders + README).

This keeps landing visuals independent so you can choose different (or the same) hero shots for the overview vs. the deep-dive page.

---

**Ultra-Luxury Development landing image**: Left unchanged at its current location (`/images/kerzner-previews/23.jpg`) per your request.

**Owner's Representation** landing section: Currently text-only (black background). No image placeholder created here.

When you're ready with the photo, the site will pick it up immediately on next load.
