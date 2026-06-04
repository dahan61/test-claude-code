# TaskFlow — Project Memory

## Overview
TaskFlow is a full-stack task manager monorepo with a React frontend and Node.js/Express API backend, backed by PostgreSQL via Prisma ORM.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Node 20 + Express + TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Validation**: Zod on all API inputs
- **Tests**: Vitest

## Project Layout
```
packages/
  ui/     — React frontend (Vite)
  api/    — Express backend (routes, services, middleware)
  types/  — Shared TypeScript interfaces and Zod schemas
```

## Standards

### TypeScript
- Strict mode is enabled everywhere (`strict: true`).
- No `any` types without explicit justification.
- Use `unknown` over `any` for untrusted data.

### API Input Validation
- **Zod is required on every API endpoint.** Never trust raw `req.body`, `req.params`, or `req.query`.
- Every route handler must parse inputs with a Zod schema before processing.
- Return 400 with structured errors for validation failures.

### Database
- **Prisma is the only way to access the database.** Never write raw SQL.
- Models live in `packages/api/prisma/schema.prisma`.
- Use the Prisma client singleton from `packages/api/src/lib/prisma.ts`.

### Testing
- Framework: Vitest
- Test files go **next to the source file** with a `.test.ts` extension.
- Mock Prisma with `vi.mock()` — never connect to a real database in tests.
- One test file per service minimum.

### Linting
- ESLint runs on all `.ts` and `.tsx` files.
- Run `npm run lint` to check; `npm run lint --fix` to auto-fix.

## Key Commands

| Command | Description |
|---|---|
| `npm run dev` | Start both API and UI in development mode |
| `npm run build` | Build all packages for production |
| `npm test` | Run all Vitest suites |
| `npm run lint` | Lint all source files |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed the database with sample data |

## Git Conventions
- Feature branches only — direct push to `main` is blocked.
- Commit messages should be concise and descriptive.

## Environment
- `DATABASE_URL` must be set in `packages/api/.env` (PostgreSQL connection string).
- Never commit `.env` files.
