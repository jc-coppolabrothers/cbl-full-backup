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
          "h-14 flex items-center transition-all duration-500 px-4",
          isMinimal 
            ? "shadow-sm bg-[var(--cb-rich-cream)] backdrop-blur-xl border-b border-[#EDE8E0]" 
            : "bg-[var(--cb-rich-cream)] backdrop-blur-md border-b border-white/20"
        )}
      >
        {/* Left: Hamburger (flex-1 spacer ensures centering of middle group + pushes to far left) */}
        <div className="flex-1 flex items-center">
          <Sheet>
            <SheetTrigger
              aria-label="Open menu"
              className="p-2 text-[var(--cb-navy)] hover:text-[var(--cb-gold)] transition-colors"
            >
              <Menu size={22} strokeWidth={1.75} />
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0 !bg-[var(--cb-rich-cream)] !text-[var(--cb-navy)]">
              <div className="flex flex-col h-full pt-36">
                <div className="px-6 py-8 space-y-6 text-base text-[var(--cb-navy)]">
                  {DIVISION_LINKS.map((link, index) => (
                    <SheetClose
                      key={`${link.href}-${index}`}
                      nativeButton={false}
                      render={
                        <Link
                          href={link.href}
                          className="block w-full text-left hover:text-[var(--cb-gold)] satoshi-bold"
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
                          className="block w-full text-left hover:text-[var(--cb-gold)] satoshi-bold"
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

        {/* Center: Division links.
            The three links are kept as a content-sized group (no w-full or justify-between on the links container)
            so the middle link (Ultra-Luxury Development) stays perfectly centered on screen.
            The left and right flex-1 spacers balance the layout.
            As the window shrinks the gaps between the three links decrease (sides move inward toward center)
            while the group as a whole remains centered.
            Current large-screen base gap/spacing preserved at the widest breakpoint.
            Hidden below md (uses hamburger menu). */}
        <div className="hidden md:flex justify-center">
          <div className="flex items-center gap-8 md:gap-12 lg:gap-20 xl:gap-28 2xl:gap-[15.75rem]">
            {DIVISION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-base tracking-[0.33px] transition-colors hover:text-[var(--cb-gold)] text-[var(--cb-navy)] satoshi-bold",
                  pathname === link.href && "text-[var(--cb-navy)]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right: "Begin the Conversation" button (flex-1 spacer + justify-end pushes to far right) */}
        <div className="flex-1 flex items-center justify-end">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[var(--cb-navy)] text-white text-sm lg:text-base tracking-[2px] px-4 lg:px-6 py-1.5 lg:py-2.5 hover:bg-[var(--cb-gold)] hover:text-[var(--cb-navy)] transition-colors satoshi-bold whitespace-nowrap"
          >
            Begin the Conversation
          </Link>
        </div>
      </div>
    </nav>
  );
}
