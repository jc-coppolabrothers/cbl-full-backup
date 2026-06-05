"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Rosewood Hotels-style Two-Part Navbar (exact spec)
 * 
 * INITIAL STATE (over hero):
 * - Top row: Centered Coppola Brothers logo (clickable Home)
 * - Bottom row: Full-width nav bar with:
 *     Left: Hamburger (opens Owner's Representation + Our Reputation + Meet the Team + Contact)
 *     Center: Construction Management | Ultra-Luxury Development | Owner's Representation (centered)
 *     Right: "Begin a Conversation" button
 * 
 * ON SCROLL (past hero):
 * - Top logo row fades out completely
 * - Bottom nav bar becomes sticky solid header at the very top
 */

const DIVISION_LINKS = [
  { href: "/construction-management", label: "Construction Management" },
  { href: "/ultra-luxury-development", label: "Ultra-Luxury Development" },
  { href: "/owners-representation", label: "Owner's Representation" },
];

const SECONDARY_LINKS = [
  { href: "/our-reputation", label: "Our Reputation" },
  { href: "/about", label: "Meet the Team" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLogoRow, setShowLogoRow] = useState(true);

  const { scrollY } = useScroll();

  // Top row smoothly shrinks and fades as we scroll (creates "replaced by bottom bar" feeling)
  const logoRowOpacity = useTransform(scrollY, [0, 280], [1, 0]);
  const topRowHeight = useTransform(scrollY, [0, 320], [64, 0]); // px - smoothly collapses the top bar box

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      setShowLogoRow(y < 420);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isMinimal = !showLogoRow;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[70] transition-colors duration-500",
        isScrolled
          ? "bg-[var(--cb-rich-cream)]/95 backdrop-blur-xl border-b border-[#EDE8E0]"
          : "bg-transparent"
      )}
    >
      {/* ========== TOP ROW: Centered Logo (fades on scroll) — Logo itself is the link (no nesting) ========== */}
      <motion.div
        style={{ 
          opacity: logoRowOpacity, 
          height: topRowHeight 
        }}
        className={cn(
          "flex items-center justify-center bg-[var(--cb-rich-cream)]/90 backdrop-blur-md border-b border-white/20 overflow-hidden",
          !showLogoRow && "pointer-events-none"
        )}
      >
        <Logo variant="logo" />
      </motion.div>

      {/* ========== BOTTOM ROW: Main Navigation Bar ========== */}
      <div
        className={cn(
          "h-14 flex items-center transition-all duration-500",
          isMinimal 
            ? "shadow-sm bg-[var(--cb-rich-cream)]/95 backdrop-blur-xl border-b border-[#EDE8E0]" 
            : "bg-[var(--cb-rich-cream)]/90 backdrop-blur-md border-b border-white/20"
        )}
      >
        <div className="relative w-full h-full">
          {/* Hamburger - firmly flush left edge */}
          <div className="absolute left-0 top-0 h-full flex items-center pl-4">
            <Sheet>
              <SheetTrigger
                aria-label="Open menu"
                className="p-2 text-[var(--cb-navy)] hover:text-[var(--cb-gold)] transition-colors"
              >
                <Menu size={22} strokeWidth={1.75} />
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] p-0 !bg-[var(--cb-rich-cream)] !text-[var(--cb-navy)]">
                <div className="flex flex-col h-full">
                  <div className="px-6 py-6 border-b border-[#EDE8E0]">
                    <Logo variant="logo" className="scale-[0.9]" />
                  </div>
                  <div className="px-6 py-8 space-y-6 text-sm text-[var(--cb-navy)]">
                    {SECONDARY_LINKS.map((link, index) => (
                      <SheetClose
                        key={`${link.href}-${index}`}
                        nativeButton={false}
                        render={
                          <Link
                            href={link.href}
                            className="block w-full text-left hover:text-[var(--cb-gold)] font-bold font-sans"
                          >
                            {link.label}
                          </Link>
                        }
                      />
                    ))}
                    <div className="h-px bg-[#EDE8E0] my-2" />
                    {DIVISION_LINKS.map((link, index) => (
                      <SheetClose
                        key={`${link.href}-${index}`}
                        nativeButton={false}
                        render={
                          <Link
                            href={link.href}
                            className="block w-full text-left hover:text-[var(--cb-gold)] font-bold font-sans"
                          >
                            {link.label}
                          </Link>
                        }
                      />
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* 
            Precise balanced centering:
            - The center of "Ultra-Luxury Development" sits exactly at 50% of the navbar.
            - Construction Management and Owner's Representation are placed at equal distances 
              from that center point (controlled by the offset value below).
            - Vertically centered in the lower nav bar (h-14).
          */}
          {/* Construction Management - evenly spaced to the LEFT of center */}
          <Link
            href="/construction-management"
            className={cn(
              "absolute hidden md:block text-sm tracking-[0.25px] transition-colors hover:text-[var(--cb-gold)] text-[var(--cb-navy)] font-bold font-sans",
              "left-[calc(50%-370px)] top-1/2 -translate-x-1/2 -translate-y-1/2",   // ← adjust 370px to change spacing (doubled from 185px); vertical middle of lower bar
              pathname === "/construction-management" && "text-[var(--cb-navy)] font-bold"
            )}
          >
            Construction Management
          </Link>

          {/* Ultra-Luxury Development - its center is the exact middle of the navbar */}
          <Link
            href="/ultra-luxury-development"
            className={cn(
              "absolute hidden md:block text-sm tracking-[0.25px] transition-colors hover:text-[var(--cb-gold)] text-[var(--cb-navy)] font-bold font-sans",
              "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold",
              pathname === "/ultra-luxury-development" && "text-[var(--cb-navy)] font-bold"
            )}
          >
            Ultra-Luxury Development
          </Link>

          {/* Owner's Representation - evenly spaced to the RIGHT of center */}
          <Link
            href="/owners-representation"
            className={cn(
              "absolute hidden md:block text-sm tracking-[0.25px] transition-colors hover:text-[var(--cb-gold)] text-[var(--cb-navy)] font-bold font-sans",
              "left-[calc(50%+370px)] top-1/2 -translate-x-1/2 -translate-y-1/2",   // ← adjust 370px to change spacing (doubled from 185px); vertical middle of lower bar
              pathname === "/owners-representation" && "text-[var(--cb-navy)] font-bold"
            )}
          >
            Owner's Representation
          </Link>

          {/* Button - firmly flush right edge */}
          <div className="absolute right-0 top-0 h-full flex items-center pr-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white text-xs tracking-[1.5px] px-6 py-2.5 hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors font-bold font-sans"
            >
              Begin a Conversation
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
