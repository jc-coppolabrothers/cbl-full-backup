# Coppola Brothers LLC — Ultra-Luxury Website Prototype

**Production-ready Next.js 15 prototype** for Coppola Brothers LLC.  
Designed to the highest standards of quiet global luxury (Kerzner International reference).

> This site will eventually replace the current Squarespace presence.

## Brand Direction

- **Ultra-luxury, understated elegance**
- Primary colors: Pantone 186 C (#C8102E) + Pantone 282 C (#041E42)
- Typography: Playfair Display (headings) + Arial family (body)
- Exact logos: `public/logos/coppola-sawblade.png` + `coppola-brothers-logo.png`

Three core divisions are prominently featured exactly as specified:
1. **Contractors Gone Wild** — Disaster recovery for wronged homeowners
2. **Construction Management** — Luxury renovations & historic preservation
3. **Ultra-Luxury Development** — Ultra-luxury branded development

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui (base-nova style)
- Framer Motion, React Hook Form + Zod, Sonner
- Fully prepared for Supabase (auth / database / storage)
- Vercel deployment optimized

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Key Pages

- `/` — Cinematic homepage with three divisions
- `/contractors-gone-wild` — Bold recovery positioning + link to separate domain
- `/construction-management`
- `/ultra-luxury-development`
- `/about`, `/gallery`, `/contact`

## Asset Replacement (Critical)

1. Replace all placeholder images (see `public/images/placeholders/README.md`)
2. Update real logo files if higher-res versions are available
3. Regenerate favicon using the sawblade icon
4. Update contact details in `lib/constants.ts`

## Supabase Integration (Future)

Detailed instructions and stubbed code live in:
- `app/api/contact/route.ts`
- `.env.example`

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.example`
4. Deploy — everything is pre-configured

## Project Structure

See `PLAN.md` for the complete architecture, folder structure, and future roadmap.

---

**Prototype Status:** Complete and ready for client review + real photography integration.

Built with obsessive attention to detail — exactly as the brand demands.


This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
