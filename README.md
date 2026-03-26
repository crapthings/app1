# AI Company OS

First MVP of an AI company operating system focused on one template company: `AI Growth Copy Studio`.

## Stack

- Next.js 16
- JavaScript
- Tailwind CSS v4
- HeroUI v3
- oRPC
- TanStack Query
- Better Auth
- Zustand
- Zod
- Drizzle ORM
- PostgreSQL

## Run

1. Copy `.env.example` to `.env.local`
2. Install dependencies with `pnpm install`
3. Start the app with `pnpm dev`
4. Open `http://localhost:3000`

## Notes

- This MVP uses an in-memory repository for fast iteration.
- `docker-compose.yml` and `drizzle.config.js` are included so the data layer can move to Postgres next.
- Better Auth is wired with a demo-session fallback so protected oRPC procedures can work during MVP iteration.

## Current Flow

1. Create a project
2. Run workflow
3. Review context, timeline and artifacts
4. Approve QA to generate the delivery package
