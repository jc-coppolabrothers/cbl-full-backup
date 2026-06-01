# Cinematic Homepage Hero Videos

This folder contains the 6 short looping AI-generated videos for the ultra-luxury full-screen homepage hero (inspired by Hilton LXR, Rosewood Hotels, and Six Senses).

## Required Files (Exact Naming)
Place the generated videos here with these exact names:

- `hero-1.mp4` — Coastal Villa at Golden Hour
- `hero-2.mp4` — Oceanfront Luxury Renovation
- `hero-3.mp4` — Historic Preservation Transformation
- `hero-4.mp4` — Ultra-Luxury Development on Coastline
- `hero-5.mp4` — Oceanfront Renovation in Progress
- `hero-6.mp4` — Serene Historic Oceanfront Estate

## How to Generate the Videos (Grok Imagine)

1. Go to grok.com or open the Grok app.
2. Select **Grok Imagine**.
3. Copy and paste **one prompt at a time** below.
4. Generate the video.
5. Download the MP4.
6. Rename it to the corresponding `hero-X.mp4`.
7. Place it in this folder: `public/videos/hero/`

---

### Video 1 – Coastal Villa at Golden Hour
Cinematic 8-second looping video of an ultra-luxury modern coastal villa at golden hour, pristine white architecture with floor-to-ceiling glass, infinity pool overlooking calm ocean, soft warm sunlight, gentle waves, extremely slow subtle camera movement, quiet refined elegance, Six Senses / Rosewood Hotels aesthetic, hyper-realistic, no people, 4K, smooth looping

### Video 2 – Oceanfront Luxury Renovation
Cinematic 8-second looping video of an oceanfront luxury home renovation at golden hour, tasteful scaffolding integrated seamlessly, dramatic sea view, modern glass walls, warm golden light reflecting on water, subtle construction details blended with finished luxury elements, very slow gentle camera pan, Six Senses level refinement, hyper-realistic, no people

### Video 3 – Historic Preservation Transformation
Cinematic 8-second looping video of a historic luxury estate being preserved and restored at golden hour, classical columns and facade with modern updates, ocean backdrop, soft warm light, elegant before/after transformation feel, extremely subtle camera movement, timeless understated elegance like Rosewood Hotels, hyper-realistic, no people

### Video 4 – Ultra-Luxury Development on Coastline
Cinematic 8-second looping video of an exclusive ultra-luxury development on a dramatic rocky coastline at golden hour, modern pavilion-style residence with natural stone and glass, infinity edge blending into the ocean, sophisticated and serene atmosphere, very slow luxurious camera movement, Hilton LXR / Six Senses aesthetic, hyper-realistic, no people

### Video 5 – Oceanfront Renovation in Progress
Cinematic 8-second looping video of a high-end oceanfront luxury renovation at golden hour, large glass windows, warm interior lighting, subtle scaffolding and finished luxury details combined, calm ocean waves in background, refined construction management scene, gentle slow camera motion, quiet luxury like Rosewood, hyper-realistic, no people

### Video 6 – Serene Historic Oceanfront Estate
Cinematic 8-second looping video of a beautifully restored historic oceanfront estate at golden hour, classical architecture meeting modern luxury, manicured gardens, soft waves lapping at the shore, warm golden light, extremely refined and exclusive atmosphere, very subtle slow camera movement, Six Senses level sophistication, hyper-realistic, no people

---

## Technical Specifications for Best Results

- **Duration**: 8 seconds (perfect for smooth looping)
- **Resolution**: 4K (3840x2160) or at minimum 1920x1080
- **Frame Rate**: 24 or 30 fps
- **Codec**: H.264 (MP4) — best browser compatibility
- **File Size**: Aim for 4–12 MB per video after compression (use HandBrake or ffmpeg for optimization)
- **Style Notes**: Extremely slow, subtle camera movement. No people. Hyper-realistic, cinematic lighting. Match the quiet luxury aesthetic of Six Senses / Rosewood / LXR.

## Implementation Notes

The homepage hero component (`components/home/HeroVideoMontage.tsx`) is built to automatically use these 6 files in sequence with:
- 7-second duration per video
- Gentle crossfades
- Very slow Ken Burns-style zoom/pan effects
- Full-screen muted autoplay looping

Once all 6 videos are placed here, the cinematic experience will activate immediately.

## Optimization Tip

After downloading from Grok Imagine, run the files through a compressor:
- **HandBrake** (recommended)
- Or ffmpeg command example:
  ```bash
  ffmpeg -i hero-1.mp4 -vcodec libx264 -crf 23 -preset slow -movflags +faststart -an hero-1-optimized.mp4
  ```

Replace the original with the optimized version.
