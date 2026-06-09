Satoshi font file detected and activated:

- File present: Satoshi-Variable.otf (copied to app/fonts/ for next/font/local)
- Size: ~49.5 KB
- Implementation: Fully enabled via next/font/local in app/layout.tsx
- Used for: Body, navigation, UI, buttons, paragraphs site-wide

The font is now live (with Cinzel headings + Playfair subheadings).

For optimal web performance (smaller size, better compression):
- Replace this .otf with the Variable .woff2 version from https://www.fontshare.com/fonts/satoshi
- Update the filename in the localFont src in app/layout.tsx if needed
- Rebuild

See app/fonts/README.md for full details and current status.