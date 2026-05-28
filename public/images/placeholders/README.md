# Image Placeholders — Ultra Luxury Prototype

All images currently used on the site are high-end royalty-free architectural photography sourced for the prototype only.

## Critical Instructions for Production

**You MUST replace every image** before public launch with Coppola Brothers' actual project photography.

### Recommended Sources for Replacements (until your photography is ready)

- Your own high-resolution project photography (preferred)
- Professional architectural photographers you work with
- Carefully selected Unsplash / Pexels (only the absolute highest quality, no people or very discreet)

## Current Placeholder Strategy

- **Hero images**: Cinematic, large-scale, dramatic lighting, mostly exteriors or grand interiors
- **Division pages**: Warm, textured, refined details (wood, stone, metal, plaster)
- **Contractors Gone Wild before/after**: "Before" shows genuine distress (tastefully), "After" shows transformed ultra-luxury

## Image Specifications (Target)

- Format: WebP primary + high-quality JPG fallback
- Hero: 2400px+ wide, 16:9 or 21:9 cinematic
- Cards/Gallery: 1200-1600px wide
- Before/After pairs: Identical framing, same lighting angle if possible
- All images: Properly compressed (<200kb ideal for hero)

## Current Images Used (Attribution for Prototype)

When you see an Unsplash link in code comments, the image is loaded via `next/image` with remotePatterns or direct URL (for prototype speed).

**Replace list (search codebase for "placeholder" or unsplash):**

1. Homepage Hero
2. Division card backgrounds
3. CGW Before/After pairs (minimum 4 dramatic examples)
4. Construction Management project examples
5. Ultra-Luxury Development renders / photography (very important — cinematic coastlines)
6. Gallery grid (12-20 images minimum)
7. About page team / process imagery

## Next.js Image Optimization

All production images should live in:
- `/public/images/hero/`
- `/public/images/gallery/{division}/`
- etc.

Then import via `/images/...` paths for best performance and no hotlinking.

---

**Owner:** Joseph / Coppola Brothers LLC
**Note:** This prototype is designed so swapping images requires only updating src paths in a few component files.
