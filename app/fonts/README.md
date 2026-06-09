# Satoshi Font Files (for body, navigation, UI)

**Status: Successfully detected and activated.**

The user placed `Satoshi-Variable.otf` in `public/fonts/`. A copy has been made at `app/fonts/Satoshi-Variable.otf` for `next/font/local`.

Satoshi is now the active font for **all body text, paragraphs, navigation links, buttons, form controls, and UI elements** across the entire site.

It pairs with Cinzel (major headings h1-h3 + .cinzel-heading) and Playfair Display (subheadings h4/h5 + accents/logo) for the understated luxury / quiet luxury aesthetic.

## Current implementation (fully activated)

In `app/layout.tsx`:

```ts
import localFont from "next/font/local";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.otf",
  variable: "--font-satoshi",
  weight: "300 900",
  style: "normal",
  display: "swap",
});
```

- The variable is included in `<html className>`
- `--font-body` is set to `var(--font-satoshi)`
- Tailwind theme `--font-sans` points to it (via globals.css)

File in use: `app/fonts/Satoshi-Variable.otf` (sourced from the `public/fonts/Satoshi-Variable.otf` you provided, ~49.5 KB).

## Updating the font file

- To switch to a better WOFF2 version (recommended for production):
  1. Download the Variable WOFF2 from https://www.fontshare.com/fonts/satoshi
  2. Replace the `.otf` with `Satoshi-Variable.woff2` in both `public/fonts/` and `app/fonts/`
  3. Change the `src` line in the localFont definition to `"./fonts/Satoshi-Variable.woff2"`
  4. Rebuild / restart dev server

## Notes

- OTF is supported by `next/font/local` (Next.js optimizes and serves the right formats to the browser).
- WOFF2 is preferred for size and performance on the web.
- The manual `@font-face` in globals.css has been removed — `next/font/local` now owns the font loading rules for optimal results.
- Changes apply globally: landing page, Ultra Luxury Development, Owner’s Representation, Construction Management, Contact, Our Reputation, About, etc.

After changing font files, run `npm run build` (or restart `npm run dev`) to pick up the updates.

## Fallbacks
Inter remains available as a secondary fallback in the font stacks if needed.