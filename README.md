# Brian Wanjiku — Personal Portfolio

A sleek, dark-mode engineering portfolio built from scratch with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Designed for fast Vercel deployment today and effortless Docker migration to a VPS later.

## Highlights

- **Bento Overview**: Flagship KHIM-TECH venture spotlight, live Nairobi (EAT) clock, live GitHub telemetry (ISR cached with graceful offline fallback), and categorized stack matrix.
- **Filterable Selected Work**: Curated showcase of full-stack platforms, AI/data projects, and client work (`RoamAfrica`, `Synk`, `Mama Fua / Gleamm`, `HumanType`, `KHIM-TECH.DEV`, and more).
- **Command Palette (`⌘K` / `Ctrl+K`)**: Instant keyboard navigation across sections, projects, resume download, and one-click email copy.
- **Markdown Blog (`/blog`)**: Static Markdown posts in `content/blog/*.md`, automatic reading time, SEO metadata, `/sitemap.xml`, and `/rss.xml`.
- **Contact API (`/api/contact`)**: Validated contact form with optional Resend email delivery.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this repository to `https://github.com/wanjikubrians-khim/BrianWanjiku.git`.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Optional environment variables:
   - `NEXT_PUBLIC_SITE_URL` — your production domain (e.g. `https://brianwanjiku.vercel.app`)
   - `RESEND_API_KEY` — enables email delivery from the contact form
   - `GITHUB_TOKEN` — increases GitHub API rate limits for live repo stats

## Migrating to a VPS (Docker)

When you're ready to self-host on a VPS:

```bash
cp .env.example .env
docker compose up -d --build
```

The container serves the Next.js standalone production server on port `3000`, ready to sit behind Nginx or Caddy with automatic HTTPS.
