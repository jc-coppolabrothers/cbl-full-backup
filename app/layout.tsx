import type { Metadata } from "next";
import { Cinzel, Playfair_Display, Geist_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/lib/constants";

/**
 * Premium typography stack for Coppola Brothers LLC (understated luxury / quiet luxury)
 * - Cinzel (serif): h1, h2, h3 — stylish, significant, elegant.
 * - Playfair Display (serif): h4, h5, subheadings, logo lockups.
 * - Satoshi (sans): body text, paragraphs, navigation, buttons, and all UI elements — clean, modern, premium.
 * - Inter (sans): secondary fallback.
 * - Geist Mono: monospace for code/labels.
 *
 * Satoshi is now fully activated via next/font/local using the file at app/fonts/Satoshi-Variable.otf
 * (sourced from public/fonts/Satoshi-Variable.otf provided by user).
 */
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

/**
 * Satoshi (body / UI / navigation font)
 * Loaded via next/font/local from the self-hosted file the user provided.
 * File: app/fonts/Satoshi-Variable.otf (copied from public/fonts/)
 * This gives full Next.js optimization: self-hosting, preloading, no external requests.
 */
const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.otf",
  variable: "--font-satoshi",
  weight: "300 900",
  style: "normal",
  display: "swap",
});

const satoshiBold = localFont({
  src: "./fonts/Satoshi-Bold.otf",
  variable: "--font-satoshi-bold",
  weight: "700",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SEO.title,
    template: "%s | Coppola Brothers LLC",
  },
  description: SEO.description,
  metadataBase: new URL("https://coppolabrothers.com"), // Update when real domain is set
  icons: {
    icon: "/logos/coppola-sawblade.png",
    apple: "/logos/coppola-sawblade.png",
  },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    images: [{ url: SEO.ogImage }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cinzel.variable} ${playfair.variable} ${satoshi.variable} ${satoshiBold.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
      style={{
        // Body / UI / navigation font: Satoshi (primary) via next/font/local.
        // Headings: Cinzel (h1-h3) and Playfair Display (h4-h5).
        '--font-body': 'var(--font-satoshi)',
      } as React.CSSProperties}
    >
      <body className="min-h-full flex flex-col bg-[var(--cb-rich-cream)]">
        <Navbar />
        
        <main className="flex-1 pt-20">
          {children}
        </main>
        
        <Footer />

        {/* Sonner — Beautiful, understated toast notifications (used for contact form success etc.) */}
        <Toaster 
          position="top-center" 
          richColors 
          closeButton 
          className="font-sans"
        />
      </body>
    </html>
  );
}
