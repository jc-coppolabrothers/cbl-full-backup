"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/common/Logo";
import { ElegantButton } from "@/components/common/ElegantButton";
import { BRAND } from "@/lib/constants";

/**
 * CINEMATIC HERO MONTAGE
 * 
 * Ultra-luxury full-screen image slideshow inspired by:
 * - Hilton LXR (lxrhotels.com)
 * - Rosewood Hotels (rosewoodhotels.com)
 * - Six Senses (sixsenses.com)
 * 
 * Features:
 * - 7-second slow, luxurious rotation
 * - Elegant crossfade + subtle Ken Burns / parallax effect
 * - Refined centered branding with exact Coppola Brothers logo
 * - Delayed elegant CTAs and scroll indicator
 * - Fully responsive with reduced motion support
 * 
 * IMAGE REPLACEMENT INSTRUCTIONS:
 * 1. Place your 5 final AI-generated images in:
 *    public/images/hero/hero-1.jpg through hero-5.jpg
 * 2. Update the `heroImages` array below to use local paths:
 *    { src: "/images/hero/hero-1.jpg", alt: "Your description" }
 * 3. Adjust the `kenBurns` direction per image if desired for variety.
 * 
 * Current images are high-quality temporary royalty-free architectural photography.
 * They will be replaced seamlessly when your assets are ready.
 */

interface HeroImage {
  src: string;
  alt: string;
  // Subtle directional bias for the Ken Burns effect
  kenBurns: "zoom-right" | "zoom-left" | "zoom-center" | "zoom-up" | "zoom-down";
}

const heroImages: HeroImage[] = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56b773?q=90&w=2400",
    alt: "Dramatic modern luxury villa at golden hour with expansive glass and stone architecture",
    kenBurns: "zoom-right",
  },
  {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=90&w=2400",
    alt: "Serene coastal estate with infinity pool overlooking the ocean at dusk",
    kenBurns: "zoom-left",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=90&w=2400",
    alt: "Elegant contemporary residence with rich natural materials and soft evening light",
    kenBurns: "zoom-center",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=90&w=2400",
    alt: "Quiet luxury waterfront home with dramatic architectural lines and calm water reflections",
    kenBurns: "zoom-up",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=90&w=2400",
    alt: "Sophisticated modern villa interior threshold opening to a private tropical garden",
    kenBurns: "zoom-down",
  },
];

// Duration per image in milliseconds (luxuriously slow, like the reference hotel sites)
const SLIDE_DURATION = 7000;

// Crossfade duration
const TRANSITION_DURATION = 1.4;

export function HeroMontage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Auto-advance the slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, SLIDE_DURATION);

    return () => clearInterval(interval);
  }, []);

  // Trigger entrance animations after first paint
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 400);
    return () => clearTimeout(timer);
  }, []);

  const currentImage = heroImages[currentIndex];

  // Ken Burns animation variants — very slow and expensive feeling
  const getKenBurnsVariants = (direction: HeroImage["kenBurns"]) => {
    const baseScale = { scale: 1.0 };
    const endScale = { scale: 1.08 };

    let x = 0;
    let y = 0;

    switch (direction) {
      case "zoom-right":
        x = 3;
        break;
      case "zoom-left":
        x = -3;
        break;
      case "zoom-up":
        y = -2.5;
        break;
      case "zoom-down":
        y = 2.5;
        break;
      case "zoom-center":
      default:
        x = 0;
        y = 0;
    }

    return {
      initial: { ...baseScale, x: x * -0.6, y: y * -0.6 },
      animate: { ...endScale, x, y },
    };
  };

  const kenBurns = getKenBurnsVariants(currentImage.kenBurns);

  // Respect reduced motion preference
  const shouldReduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#041E42]">
      {/* ============================================
          IMAGE MONTAGE LAYER
          ============================================ */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          {heroImages.map((image, index) => {
            const isActive = index === currentIndex;
            const variants = getKenBurnsVariants(image.kenBurns);

            return (
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: isActive ? 1 : 0,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: TRANSITION_DURATION,
                  ease: [0.22, 1.0, 0.36, 1],
                }}
              >
                {/* Ken Burns wrapper — only animates on the active slide */}
                <motion.div
                  className="absolute inset-0"
                  initial={isActive && !shouldReduceMotion ? variants.initial : false}
                  animate={isActive && !shouldReduceMotion ? variants.animate : false}
                  transition={{
                    duration: SLIDE_DURATION / 1000 + 0.5,
                    ease: "linear",
                  }}
                >
                  {/* The actual image — using native img for maximum control during transforms */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                    draggable={false}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* ============================================
          SOPHISTICATED OVERLAYS (brand-aligned)
          Deep navy + cream for quiet luxury readability
          ============================================ */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#041E42]/70 via-[#041E42]/55 to-[#041E42]/75" />
      <div className="absolute inset-0 bg-[radial-gradient(#F5F2ED_0.6px,transparent_1.2px)] bg-[length:5px_5px] opacity-[0.035]" />
      {/* Additional subtle vignette for cinematic depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

      {/* ============================================
          CENTERED BRANDING & CONTENT
          ============================================ */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        {/* Elegant location tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1.0, 0.32, 1] }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-1.5 text-[10px] tracking-[4px] text-white/60">
            PALM BEACH  •  FLORIDA  •  GLOBAL
          </div>
        </motion.div>

        {/* Exact Coppola Brothers Logo (large and prominent) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
          transition={{ duration: 1.0, delay: 0.35, ease: [0.23, 1.0, 0.32, 1] }}
          className="mb-4"
        >
          <Logo variant="logo" className="mx-auto scale-[1.15] md:scale-[1.25]" />
        </motion.div>

        {/* Refined tagline using Playfair Display */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 25 }}
          transition={{ duration: 1.0, delay: 0.75, ease: [0.23, 1.0, 0.32, 1] }}
          className="mb-10 max-w-[22ch] text-2xl tracking-[-0.4px] text-white/90 md:text-[26px] md:tracking-[-0.5px] font-serif"
        >
          {BRAND.tagline}
        </motion.p>

        {/* Primary CTAs — appear after the branding settles (luxury pacing) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.9, delay: 1.35, ease: [0.23, 1.0, 0.32, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <ElegantButton
            href="#divisions"
            variant="gold"
            className="text-xs tracking-[1.5px] px-8 py-3.5"
          >
            EXPLORE OUR DIVISIONS
          </ElegantButton>
          <ElegantButton
            href="/contact"
            className="bg-[#FAF8F4] text-[#041E42] hover:bg-white border-[#FAF8F4] hover:border-white shadow-sm text-xs tracking-[1.5px] px-8 py-3.5"
          >
            Begin the Conversation
          </ElegantButton>
        </motion.div>
      </div>

      {/* ============================================
          SUBTLE SCROLL INDICATOR
          Quiet and elegant, matching the hotel references
          ============================================ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 0.7 : 0 }}
        transition={{ delay: 2.4, duration: 1.2 }}
        className="absolute bottom-9 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[10px] tracking-[3px] text-white/50"
      >
        <div>SCROLL TO BEGIN</div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-px w-px border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-white/60"
        />
      </motion.div>

      {/* Small progress dots (very subtle) */}
      <div className="absolute bottom-9 right-6 z-20 hidden md:flex gap-2">
        {heroImages.map((_, index) => (
          <div
            key={index}
            className={`h-px w-6 transition-all duration-700 ${
              index === currentIndex ? "bg-white/70" : "bg-white/20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
