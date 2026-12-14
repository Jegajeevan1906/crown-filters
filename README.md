# Crown Filters — Water Purification & Filtration Solutions Website

Production-quality React + TypeScript + Vite + Tailwind CSS website for **Crown Filters** (Bengaluru, Karnataka, India).

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Static Route Generation

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` compiles TypeScript, bundles with Vite, and runs `scripts/postbuild.mjs` to emit per-route SEO HTML shells (`dist/<route>/index.html`) with route-specific titles, meta descriptions, Open Graph tags, canonical URLs, and a full `sitemap.xml`.

## Backend Integration (Optional Supabase)

- Schema: `supabase/schema.sql`
- Environment variables: copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- When backend credentials are omitted, forms use isolated `localStorage` demo storage (`crown_filters_demo_submissions_v1`).

## Business & Tracking Configuration

All editable placeholders (storefront address pending verification, phone/WhatsApp placeholders, Google Business Profile link, GA4/GTM tracking IDs, and Bengaluru service areas pending confirmation) live in `src/config/business.ts`.
