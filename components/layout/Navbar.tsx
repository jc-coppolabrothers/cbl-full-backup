"use client";

import React, { useState, useEffect, useRef } from "react";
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
 *     Left: Hamburger (opens the three divisions first, then Our Reputation, Meet the Team, Contact)
 *     Center: Construction Management | Ultra-Luxury Development | Owner's Representation (centered)
 *     Right: "Begin the Conversation" button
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

  // Top row smoothly shrinks upward as we scroll (creates "replaced by bottom bar" feeling)
  // Remains 100% opaque (no fade on the section itself)
  const topRowHeight = useTransform(scrollY, [0, 640], [85, 0]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      setShowLogoRow(y < 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isMinimal = !showLogoRow;

  // Responsive: hide the three division links when "Owner's Representation" gets within ~pt-1 (4px) of the button
  const [showDivisions, setShowDivisions] = useState(true);
  const linksRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  const updateDivisionVisibility = () => {
    if (window.innerWidth < 768) {
      setShowDivisions(true); // CSS 'hidden md:flex' handles below md
      return;
    }
    if (!linksRef.current || !buttonRef.current) {
      setShowDivisions(true);
      return;
    }
    const linksRect = linksRef.current.getBoundingClientRect();
    const buttonRect = buttonRef.current.getBoundingClientRect();
    const distance = buttonRect.left - linksRect.right;
    const threshold = 4; // pt-1 ≈ 4px
    setShowDivisions(distance > threshold);
  };

  useEffect(() => {
    updateDivisionVisibility();
    window.addEventListener('resize', updateDivisionVisibility);
    return () => window.removeEventListener('resize', updateDivisionVisibility);
  }, []);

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
          height: topRowHeight 
        }}
        className={cn(
          "flex items-center justify-center bg-[var(--cb-rich-cream)] backdrop-blur-md border-b border-white/20 overflow-hidden",
          !showLogoRow && "pointer-events-none"
        )}
      >
        <Logo variant="logo" />
      </motion.div>

      {/* ========== BOTTOM ROW: Main Navigation Bar ========== */}
      <div
        className={cn(
          "h-14 flex items-center transition-all duration-500 px-4 relative",
          isMinimal 
            ? "shadow-sm bg-[var(--cb-rich-cream)] backdrop-blur-xl border-b border-[#EDE8E0]" 
            : "bg-[var(--cb-rich-cream)] backdrop-blur-md border-b border-white/20"
        )}
      >
        {/* Left: Hamburger + small buffer (flex-1 pushes the absolute center group to stay truly centered) */}
        <div className="flex-1 flex items-center">
          <Sheet>
            <SheetTrigger
              aria-label="Open menu"
              className="p-2 mr-1 text-[var(--cb-navy)] hover:text-[var(--cb-gold)] transition-colors"
            >
              <Menu size={22} strokeWidth={1.75} />
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0 !bg-[var(--cb-rich-cream)] !text-[var(--cb-navy)]">
              <div className="flex flex-col h-full pt-36">
                <div className="px-6 py-8 space-y-6 text-sm text-[var(--cb-navy)]">
                  {DIVISION_LINKS.map((link, index) => (
                    <SheetClose
                      key={`${link.href}-${index}`}
                      nativeButton={false}
                      render={
                        <Link
                          href={link.href}
                          className="block w-full text-left uppercase tracking-[3px] hover:text-[var(--cb-gold)]"
                        >
                          {link.label}
                        </Link>
                      }
                    />
                  ))}
                  <div className="h-px bg-[#EDE8E0] my-2" />
                  {SECONDARY_LINKS.map((link, index) => (
                    <SheetClose
                      key={`${link.href}-${index}`}
                      nativeButton={false}
                      render={
                        <Link
                          href={link.href}
                          className="block w-full text-left uppercase tracking-[3px] hover:text-[var(--cb-gold)]"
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

        {/* Center: Division links — absolutely centered so Ultra-Luxury Development stays perfectly centered at all times.
            Responsive gaps let the two outer divisions get closer as the window shrinks.
            The flex-1 left/right spacers create the side buffers.
            Hidden below md (uses hamburger menu). */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
          <div 
            ref={linksRef}
            className={`flex items-center gap-5 md:gap-6 lg:gap-8 xl:gap-10 2xl:gap-12 mr-2 transition-opacity duration-200 ${showDivisions ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            {DIVISION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm uppercase tracking-[3px] transition-colors hover:text-[var(--cb-gold)] text-[var(--cb-navy)] whitespace-nowrap",
                  pathname === link.href && "text-[var(--cb-navy)]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right: "Begin the Conversation" button (flex-1 + justify-end + ml-2 buffer immediately left of the button) */}
        <div className="flex-1 flex items-center justify-end">
          <Link
            ref={buttonRef}
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white text-sm uppercase tracking-[3px] px-4 lg:px-6 py-1.5 lg:py-2.5 hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors whitespace-nowrap ml-2"
          >
            Begin the Conversation
          </Link>
        </div>
      </div>
    </nav>
  );
}
