# AGENTS.md

## Project Context

Chef Abbie is a marketing site for private chef Abigail Serbins. It uses the React Vite Starter boilerplate (React 19, Vite, Tailwind v4, React Router). Treat it as user-owned application code, keep changes focused on the user's request, and preserve existing project conventions.

Start with `README.md` for local setup, environment variables, and deploy workflow.

## Key Files

- `src/`: frontend application source.
- `src/config/site.ts`: branding and primary nav.
- `src/App.tsx`: route table.
- `src/api` is unused — forms persist locally via `src/lib/submissions.js` until a backend is added.
- `.env.local`: local-only environment values; never commit secrets.

## Working Notes

- Use `npm run dev` for local development.
- Keep Chef Abbie copy, photography, and V2 layout unless the user asks to change them.
- Reuse existing component folders (`components/v2`, `components/site`, `lib/images.js`) before adding parallel systems.
- Run the relevant checks from `package.json` (`lint`, `test:run`, `build`) before finishing code changes.
