# Font Files (body: Neue-Haas-Grotesk, navigation: Crimson Text, etc.)

**Current body font: Neue-Haas-Grotesk (replaced Satoshi-Variable)**

The user placed `Neue-Haas-Grotesk.ttf` in `public/fonts/`. A copy has been made at `app/fonts/Neue-Haas-Grotesk.ttf` for `next/font/local`.

Neue-Haas-Grotesk is now the active font for **all body text, paragraphs, buttons, forms, and other UI elements** across the entire site (via --font-body and --font-sans).

Navigation uses Crimson Text (CrimsonText-Regular for regular nav text; CrimsonText-SemiBold for active/bold nav items) via dedicated classes (.crimson-regular / .crimson-semibold).

It pairs with Cinzel (major headings h1-h3 + .cinzel-heading) and Playfair Display (subheadings h4/h5 + accents/logo) for the understated luxury / quiet luxury aesthetic.

## Current implementation (body font)

In `app/layout.tsx`:

```ts
import localFont from "next/font/local";

const neueHaas = localFont({
  src: "./fonts/Neue-Haas-Grotesk.ttf",
  variable: "--font-neue-haas",
  weight: "400 700",
  style: "normal",
  display: "swap",
});
```

- The variable is included in `<html className>`
- `--font-body` is set to `var(--font-neue-haas)`
- Tailwind theme `--font-sans` points to it (via globals.css)

File in use: `app/fonts/Neue-Haas-Grotesk.ttf` (sourced from `public/fonts/Neue-Haas-Grotesk.ttf`).

## Navigation fonts (separate)

Crimson Text loaded similarly:
- CrimsonText-Regular.ttf → --font-crimson-regular
- CrimsonText-SemiBold.ttf → --font-crimson-semibold

See `components/layout/Navbar.tsx` and `components/layout/Footer.tsx` for usage in nav links (regular vs. semibold for active/bold).

## Notes

- The provided .ttf is used directly (adjust weight range in localFont if this file is a specific weight only).
- `next/font/local` owns the font loading rules for optimal results (self-hosted, preloaded).
- Changes apply globally for body/UI: landing page, Ultra Luxury Development, Owner’s Representation, Construction Management, Contact, Our Reputation, About, etc.
- Headings (Cinzel / Playfair) and other elements remain unchanged.

After changing font files, run `npm run build` (or restart `npm run dev`) to pick up the updates.

## Fallbacks
Inter remains available as a secondary fallback in the font stacks if needed. (Satoshi remnants may still exist in public/fonts/ but are no longer the primary body font.)