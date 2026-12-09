# Brian Wanjiku — Portfolio

Editorial engineering portfolio built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Designed for Vercel deployment today and clean Docker self-hosting on a VPS later.

## Architecture

- **Editorial Typography & Contrast**: Warm bone paper (`#F4F1EA`) paired with deep ink (`#141312`), `Instrument Serif` italic display accents, `Plus Jakarta Sans`, and `JetBrains Mono`.
- **Flagship Case Studies**: Full-bleed alternating visual spreads for `RoamAfrica`, `Synk`, `Mama Fua`, and `HumanType`, plus an interactive ink-hover project archive.
- **Hire & Takeover Positioning**: Full-bleed dark-ink services band covering 0→1 product builds, project takeovers/rescue, and production ML/AI systems.
- **Markdown Writing (`/blog`)**: Static Markdown posts in `content/blog/*.md` with `/rss.xml` and `/sitemap.xml`.
- **Contact API (`/api/contact`)**: Validated inquiry endpoint with optional Resend email delivery.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Deploying to Vercel

Import `https://github.com/wanjikubrians-khim/BrianWanjiku.git` in Vercel. Optional environment variables are documented in `.env.example`.

## Migrating to a VPS (Docker)

```bash
cp .env.example .env
docker compose up -d --build
```
