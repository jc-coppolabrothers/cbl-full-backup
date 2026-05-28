import type { Metadata } from "next";
import { Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/lib/constants";

/**
 * Premium typography stack for Coppola Brothers LLC
 * - Playfair Display: Closest elegant free serif to "Elephant". Used for all headings & logo lockups.
 * - System stack (Arial family): Used for body, navigation, UI. Strong, timeless, highly legible.
 */
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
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
      className={`${playfair.variable} ${geistMono.variable} h-full antialiased`}
      style={{
        // Body font stack: Prioritize Arial / system UI as per brand guidelines
        // This gives the clean, strong, timeless feel of Arial Black for emphasis
        '--font-body': 'Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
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
