"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

/**
 * ULTRA-LUXURY VIDEO HERO MONTAGE
 * 
 * Designed to feel like the cinematic heroes on:
 * - lxrhotels.com (Hilton LXR)
 * - rosewoodhotels.com (Rosewood)
 * - sixsenses.com (Six Senses)
 * 
 * Features:
 * - 6 short looping AI-generated videos (hero-1.mp4 → hero-6.mp4)
 * - 7-second duration per video
 * - Extremely gentle crossfades
 * - Very slow, luxurious Ken Burns zoom + pan on the active video
 * - Scroll-driven text choreography:
 *     1. Elegant centered white tagline fades out as you scroll
 *     2. Refined secondary headline (highlighting the 3 divisions) fades in
 * - Zero heavy CTAs or buttons in the hero — the videos are the star
 * - All text is pure white and perfectly centered
 * 
 * VIDEO PLACEMENT:
 * Put your AI-generated files in:
 *   public/videos/hero/hero-1.mp4 through hero-6.mp4
 * 
 * See public/videos/hero/README.md for the exact Grok Imagine prompts.
 */

interface VideoItem {
  src: string;
  label: string; // For accessibility / future use
}

const VIDEO_COUNT = 6;
const FADE_DURATION = 1.6;   // Very gentle crossfade between videos

// Build the video list (component will gracefully skip missing files)
const videoSources: VideoItem[] = Array.from({ length: VIDEO_COUNT }, (_, i) => ({
  src: `/videos/hero/hero-${i + 1}.mp4`,
  label: `Hero video ${i + 1}`,
}));

export function HeroVideoMontage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Refs for controlling each video element individually
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([]);

  // Scroll progress for text choreography
  const { scrollYProgress } = useScroll();
  const taglineOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const secondaryOpacity = useTransform(scrollYProgress, [0.35, 0.7], [0, 1]);

  // Preload next video (performance)
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % VIDEO_COUNT;
    const video = document.createElement("video");
    video.src = videoSources[nextIndex].src;
    video.preload = "metadata";
  }, [currentIndex]);

  // Control playback: play current from start, pause others. Triggered when index changes.
  useEffect(() => {
    videoRefs.current.forEach((videoEl, index) => {
      if (!videoEl) return;

      if (index === currentIndex) {
        videoEl.currentTime = 0; // Always start from beginning when it becomes active
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay might be blocked in some environments; ignore
          });
        }
      } else {
        videoEl.pause();
      }
    });
  }, [currentIndex]);

  // Very slow, luxurious Ken Burns (scale + pan) - restarts with each new video
  const kenBurnsVariants = {
    initial: { scale: 1.0, x: -1.8, y: -0.9 },
    animate: { scale: 1.06, x: 2.0, y: 0.7 },
  };

  const handleVideoError = (index: number) => {
    console.warn(`Hero video ${index + 1} not found or failed to load.`);
  };

  // === SEQUENTIAL PLAY LOGIC (the key fix) ===
  // Each video plays fully once (no loop attribute), then we advance on 'ended'
  const handleVideoEnded = (endedIndex: number) => {
    const nextIndex = (endedIndex + 1) % VIDEO_COUNT;
    setCurrentIndex(nextIndex);
  };

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-black">
      {/* =====================================================
          VIDEO MONTAGE LAYER
          ===================================================== */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          {videoSources.map((video, index) => {
            const isActive = index === currentIndex;

            return (
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: isActive ? 1 : 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: FADE_DURATION,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Ken Burns wrapper — slow luxurious movement only on active video */}
                <motion.div
                  className="absolute inset-0 overflow-hidden"
                  initial={isActive ? kenBurnsVariants.initial : false}
                  animate={isActive ? kenBurnsVariants.animate : false}
                  transition={{
                    duration: 8.5, // Matches ~8s video length + crossfade for luxurious feel
                    ease: "linear",
                  }}
                >
                  <video
                    ref={(el) => { videoRefs.current[index] = el; }}
                    src={video.src}
                    className="absolute inset-0 w-full h-full min-h-full min-w-full object-cover"
                    autoPlay
                    muted
                    playsInline
                    preload="metadata"
                    onError={() => handleVideoError(index)}
                    onEnded={() => handleVideoEnded(index)}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* =====================================================
          CINEMATIC OVERLAYS — Deep, quiet, seductive
          ===================================================== */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_0.8px,transparent_1.5px)] bg-[length:4px_4px]" />

      {/* =====================================================
          TEXT CHOREOGRAPHY — Pure white, perfectly centered
          ===================================================== */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div className="relative w-full max-w-5xl px-6 text-center text-white">
          {/* Primary Tagline — fades out on scroll */}
          <motion.div
            style={{ opacity: taglineOpacity }}
            className="font-serif text-[42px] leading-[0.96] tracking-[-2.2px] md:text-[58px] md:tracking-[-3.2px] lg:text-[68px]"
          >
            Understated.<br />
            Exceptional.<br />
            Timeless.
          </motion.div>

          {/* Secondary Headline — fades in as you scroll (highlights the three divisions) */}
          <motion.div
            style={{ opacity: secondaryOpacity }}
            className="mt-8 text-[15px] tracking-[3.5px] text-white/90 md:text-[17px] md:tracking-[4px]"
          >
            LEGACY RESOLUTION &nbsp;&nbsp;•&nbsp;&nbsp; CONSTRUCTION MANAGEMENT &nbsp;&nbsp;•&nbsp;&nbsp; ULTRA-LUXURY DEVELOPMENT
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          VERY SUBTLE SCROLL PROMPT (bottom)
          ===================================================== */}
      <motion.div
        initial={{ opacity: 0.6 }}
        animate={{ opacity: [0.6, 0.35, 0.6] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 text-center text-[10px] tracking-[4px] text-white/60"
      >
        SCROLL TO BEGIN
      </motion.div>
    </section>
  );
}
