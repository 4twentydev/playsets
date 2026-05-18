# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js App Router project with no `src/` directory. Route files live in `app/`, shared UI in `components/`, utilities and validators in `lib/`, database schema/client code in `db/`, and server-only integrations in `server/`.

Key paths:

- `app/`: public pages, admin routes, layout, metadata, and global CSS.
- `components/`: reusable marketing, form, admin, and shadcn-style UI components.
- `db/schema.ts`: Drizzle table definitions for Neon Postgres.
- `server/quote.ts`: server action for yard-fit quote submissions.
- `.env.example`: required environment variable names.

## Build, Test, and Development Commands

Use Bun as the package manager.

- `bun install`: install dependencies.
- `bun run dev`: start the local Next.js dev server.
- `bun run build`: run a production build.
- `bun run lint`: run Biome checks.
- `bun run format`: format files with Biome.
- `bun run db:generate`: generate Drizzle migrations.
- `bun run db:migrate`: apply Drizzle migrations.

## Coding Style & Naming Conventions

Use TypeScript, server components by default, and client components only for browser interactivity. Keep imports organized with Biome. Use 2-space indentation, double quotes, and semicolons.

Use `PascalCase` for React components, `camelCase` for functions and variables, and kebab-case route folders. Prefer shared data in `lib/site-data.ts` over duplicating marketing copy across pages.

## Testing Guidelines

No test runner is configured yet. Until one is added, validate changes with `bun run lint` and `bun run build`. When tests are introduced, place them near the code or under `tests/` with `.test.ts` or `.test.tsx` suffixes.

## Commit & Pull Request Guidelines

Current history only contains the initial repository commit. Use short, imperative commit messages such as `Add quote form` or `Configure Drizzle schema`.

Pull requests should include a summary, screenshots for UI changes, environment or migration notes, and verification commands run.

## Security & Configuration

Never commit real secrets. Use `.env.local` for local values and Vercel environment variables in production. Required keys are documented in `.env.example`.
