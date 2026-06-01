# Homepage Hero Images — Cinematic Montage

This folder is for the 5 ultra-luxury hero images used in the full-screen cinematic slideshow on the homepage.

## Required Files (Exact Naming)
- `hero-1.jpg`
- `hero-2.jpg`
- `hero-3.jpg`
- `hero-4.jpg`
- `hero-5.jpg`

## Image Specifications (for best results matching Hilton LXR / Rosewood / Six Senses)
- **Resolution**: Minimum 2400px wide (ideally 3000–4000px+ for retina)
- **Aspect Ratio**: 16:9 or wider (hero will be cropped elegantly on all devices)
- **Style**: Quiet luxury, cinematic, architectural. Think:
  - Dramatic modern villas at golden hour or blue hour
  - Serene infinity pools overlooking the ocean
  - Elegant stone, wood, and water details
  - Soft natural light, rich textures, no people or very discreet figures
  - Color palette that works with deep navy + cream overlays
- **Format**: High-quality JPG (85–92 quality)
- **Optimization**: Run through ImageOptim, Squoosh, or Vercel Image Optimizer after upload

## Current State
The component in `components/home/HeroMontage.tsx` is built to use these exact filenames from `/images/hero/`.

Until your AI-generated images are placed here, the site uses high-end royalty-free architectural photography as temporary stand-ins (clearly marked in code).

## How to Swap
1. Upload your 5 final images with the exact names above.
2. In `components/home/HeroMontage.tsx`, update the `heroImages` array to use local paths:
   ```ts
   { src: "/images/hero/hero-1.jpg", alt: "..." }
   ```
3. Delete or comment out the temporary external URLs.

## Recommended AI Prompt Direction (for consistency)
"Ultra-luxury modern villa on the coast at dusk, cinematic lighting, quiet elegance, architectural photography in the style of Hilton LXR and Rosewood Hotels, rich textures, deep shadows, soft gold light, no people, highly detailed, 8k"

Repeat with variations (different angles, times of day, materials, pool vs. interior threshold, etc.).

## Performance Note
These images are the most important visual asset on the site. Keep total file size reasonable (< 800KB each after optimization) for fast first paint.
