# Chef Abbie

Private chef and intimate catering site for Abigail Serbins, built on the [React Vite Starter](https://github.com/micah1120/react-vite-starter) boilerplate.

**React 19**, **Vite**, **React Router**, **Tailwind v4**, **TanStack Query**, **React Hook Form + Zod**, optional **Supabase Auth**, **Vitest**, and **GitHub Actions CI**. Deploy on **Vercel**.

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Command            | Description     |
| ------------------ | --------------- |
| `npm run dev`      | Dev server      |
| `npm run build`    | Production build |
| `npm run lint`     | oxlint          |
| `npm run test`     | Vitest (watch)  |
| `npm run test:run` | Vitest (CI)     |

## Environment variables

Copy `.env.example` → `.env.local`:

| Variable | Required | Description |
| -------- | -------- | ----------- |
| `VITE_APP_NAME` | No | Brand name (default: Chef Abbie) |
| `VITE_SUPABASE_URL` | Pair | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Pair | Supabase anon key |

On **Vercel**, add the same `VITE_*` variables for Production (and Preview if needed). Never commit `.env.local`.

Contact, booking, payment, and agreement submissions are stored in the browser until a backend (for example Supabase) is connected.

## Vercel deploy

1. Push to GitHub.
2. **Import** the repo in Vercel (framework: Vite).
3. Build: `npm run build`, output: `dist`.
4. `vercel.json` provides SPA fallback for client-side routes.

## Project structure

```
src/
  components/   layout, pages, ui
  config/       site branding and nav
  contexts/     AuthProvider
  hooks/        shared hooks
  lib/          images, content, utils
  pages/        route screens
  providers/    Query, theme, auth shell
  env.ts        validated environment
```
