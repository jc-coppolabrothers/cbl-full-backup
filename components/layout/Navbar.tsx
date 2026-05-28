"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

/**
 * Ultra-luxury Navbar
 * - Transparent over hero, solid on scroll
 * - Refined typography and generous spacing (Kerzner-inspired)
 * - Mobile: Elegant full-screen sheet with refined motion
 * 
 * FUTURE SUPABASE: Add a "Client Portal" link here once auth is wired.
 */
export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-[var(--cb-rich-cream)]/95 backdrop-blur-xl border-b border-[#EDE8E0]" 
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
        {/* Logo - Using full logo image as requested */}
        <div className="flex-shrink-0 mr-10">
          <Logo variant="logo" />
        </div>

        {/* Desktop Navigation — Even, professional spacing */}
        <div className="hidden md:flex flex-1 items-center justify-center">
          <div className="flex items-center gap-8 lg:gap-10 text-sm">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "nav-link transition-colors",
                    isActive 
                      ? isScrolled 
                        ? "text-[var(--cb-navy)] font-semibold" 
                        : "text-white font-semibold"
                      : isScrolled 
                        ? "text-[var(--cb-text-primary)] hover:text-[var(--cb-navy)]" 
                        : "text-white/90 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right side actions - with proper breathing room */}
        <div className="hidden md:flex flex-shrink-0 ml-8">
          <Link 
            href="/contact" 
            className="btn-luxury text-xs py-2.5 px-6"
          >
            Begin a Conversation
          </Link>
        </div>

        {/* Mobile Menu — Refined Sheet */}
        <div className="md:hidden">
          <Sheet>
            {/* Use render pattern to avoid nested button (Base UI requirement) */}
            <SheetTrigger
              aria-label="Open menu"
              className="p-2 -mr-2 text-[var(--cb-navy)] hover:text-[var(--cb-gold)] transition-colors"
            >
              <Menu size={22} strokeWidth={1.75} />
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="mobile-nav w-[86%] max-w-[320px] border-l border-[#EDE8E0] p-0"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 h-20 border-b border-[#EDE8E0]">
                  <Logo variant="logo" className="scale-[0.85] origin-left" />
                  {/* Built-in close button from SheetContent handles this */}
                </div>

                <div className="flex flex-col px-6 py-8 gap-6 text-lg">
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          "py-1 transition-colors",
                          isActive 
                            ? "text-[var(--cb-navy)] font-semibold" 
                            : "text-[var(--cb-text-primary)]"
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-auto px-6 pb-10">
                  <Link 
                    href="/contact" 
                    className="btn-luxury w-full justify-center text-sm"
                  >
                    Begin a Conversation
                  </Link>
                  <p className="text-center text-[10px] tracking-[1.5px] text-[var(--cb-text-muted)] mt-8">
                    PALM BEACH, FLORIDA
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
