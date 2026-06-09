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
 * - Neue-Haas-Grotesk (sans): body text, paragraphs, buttons, and all UI elements — clean, modern, premium.
 * - Crimson Text (serif): available for other uses (no longer primary for navigation).
 * - Inter (sans): secondary fallback.
 * - Geist Mono: monospace for code/labels.
 *
 * Neue-Haas-Grotesk loaded for body/UI from app/fonts/ (sourced from public/fonts/).
 * Crimson Text loaded for navigation from app/fonts/ (sourced from public/fonts/).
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
 * Neue-Haas-Grotesk (body / UI font)
 * Loaded via next/font/local from the self-hosted file in public/fonts (copied to app/fonts/).
 * This replaces Satoshi-Variable as the main body sans-serif font.
 * Gives full Next.js optimization: self-hosting, preloading, no external requests.
 */
const neueHaas = localFont({
  src: "./fonts/Neue-Haas-Grotesk.ttf",
  variable: "--font-neue-haas",
  // Assuming the provided file supports a range of weights; adjust if it's a specific weight file.
  weight: "400 700",
  style: "normal",
  display: "swap",
});

const neueHaasBold = localFont({
  src: "./fonts/Neue-Haas-Grotesk-Bold.ttf",
  variable: "--font-neue-haas-bold",
  weight: "700",
  style: "normal",
  display: "swap",
});

/**
 * Crimson Text (navigation font)
 * Regular navigation text: CrimsonText-Regular
 * Active/bold navigation items: CrimsonText-SemiBold
 * Loaded from app/fonts/ (copied from public/fonts/).
 */
const crimsonRegular = localFont({
  src: "./fonts/CrimsonText-Regular.ttf",
  variable: "--font-crimson-regular",
  weight: "400",
  style: "normal",
  display: "swap",
});

const crimsonSemiBold = localFont({
  src: "./fonts/CrimsonText-SemiBold.ttf",
  variable: "--font-crimson-semibold",
  weight: "600",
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
      className={`${cinzel.variable} ${playfair.variable} ${neueHaas.variable} ${neueHaasBold.variable} ${crimsonRegular.variable} ${crimsonSemiBold.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
      style={{
        // Body / UI font: Neue-Haas-Grotesk (primary) via next/font/local.
        // Navigation elements (footer explore, navbar divisions/button/hamburger) use Neue-Haas-Grotesk (regular + bold variant).
        // (Crimson Text remains available but is no longer used for main nav.)
        // Headings: Cinzel (h1-h3) and Playfair Display (h4-h5).
        '--font-body': 'var(--font-neue-haas)',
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
