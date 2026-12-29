# Portfolio — Bastian Altamirano

Personal portfolio website built with Next.js 14 and TypeScript.  
Deploy-ready for Vercel.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styles:** plain CSS with variables, light and dark
- **Type:** Mona Sans and JetBrains Mono, self-hosted
- **Deploy:** Vercel

## Local setup

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option B — GitHub

1. Push this repo to GitHub
2. Go to https://vercel.com/new
3. Import the repository
4. Click Deploy — no env vars needed

## Editing the content

- Texts in English and Spanish: `lib/translations.ts`
- Links: `lib/links.ts`
- Screens: `public/work/` (real products, fictional data)
- Colours and type: the variables at the top of `app/globals.css`
