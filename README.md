# Adogtame Care Frontend

**English** | [Español](README.es.md)

Adogtame Care is a pet care management application that helps pet owners and their
trusted collaborators manage the daily care, health information and routines of
their pets.

This repository contains the web frontend. It consumes the REST API of the
[Adogtame Care Backend](https://github.com/Erick-Hernandez-Ortega/adogtame-care-backend)
(NestJS), which owns business rules, persistence, authentication and authorization.

It is also a software engineering learning project: architecture, maintainability,
testing and accessibility matter as much as features.

## Features

| Area            | What you can do                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| Public site     | Landing page with search and social metadata                                                          |
| Account         | Register, log in and out, with a protected private area                                               |
| Dashboard       | Summary of your pets, the care pending today and the upcoming vaccines                                |
| Pets            | Register, edit, archive, restore and search them                                                      |
| Collaboration   | Invite collaborators by link, make them owners, remove them or leave a pet                            |
| Health          | Weight (with a chart), vaccinations, medications, allergies, medical conditions and veterinary visits |
| Care            | Routines, marking them as done, history and progress over a period                                    |
| Across all pets | Health and care sections, and a calendar of the coming days                                           |

The interface is available in English and Spanish.

## What's next

The project keeps evolving, and anything above can be improved. Some ideas, not
commitments:

- Pet photos.
- Reminders and notifications.
- Password recovery and a user name for the account.
- Sending invitations by email and listing the pending ones.
- Deleting routines and correcting what was marked as done.
- A public demo and screenshots.

Most of them need the backend to grow first.

## Tech stack

- [TanStack Start](https://tanstack.com/start) (SSR) with TanStack Router, TanStack Query and React 19
- TypeScript in strict mode
- Tailwind CSS 4 and shadcn/ui primitives (Base UI)
- Zod for validation, Varlock for environment variables
- Paraglide JS for internationalization
- Vitest and Testing Library for tests
- Biome for linting and formatting
- Bun as package manager

## Getting started

Requirements: Bun 1.4 or later, and a running instance of the backend (see its
README; it listens on `http://localhost:3000` by default).

```bash
bun install
echo "API_URL=http://localhost:3000" > .env   # only the first time
bun run dev
```

The application runs on [http://localhost:3001](http://localhost:3001).

## Scripts

| Command                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `bun run dev`          | Starts the development server.                    |
| `bun run build`        | Creates the production build.                     |
| `bun run serve`        | Previews the production build.                    |
| `bun run check-types`  | Builds the app and runs the TypeScript compiler.  |
| `bun run test`         | Runs the tests once with Vitest.                  |
| `bun run test:watch`   | Runs the tests in watch mode.                     |
| `bun run test:e2e`     | Runs the browser tests with Playwright.           |
| `bun run lint`         | Runs Biome without modifying files.               |
| `bun run check`        | Runs Biome and applies safe fixes and formatting. |
| `bun run env:generate` | Regenerates `src/env.ts` from `.env.schema`.      |

## Browser tests

Playwright drives the main flows in the Chrome installed in the system, against a
real local backend. They start their own copy of the app on port 3101.

The backend limits requests, and the tests exceed its defaults. Run a separate
instance of it for them, with higher limits:

```bash
# in the backend, after building it
PORT=3100 THROTTLE_LIMIT=100000 AUTH_THROTTLE_LIMIT=10000 \
    LOGIN_ACCOUNT_THROTTLE_LIMIT=10000 pnpm start:prod

# here
API_URL=http://localhost:3100 bun run test:e2e
```

They leave `e2e-…@example.test` accounts and their data in the database of that
backend, and refuse to run against one that is not local.

## Continuous integration

GitHub Actions runs two jobs on every push to `main`
([workflow](.github/workflows/ci.yml)): `lint`, `check-types` and `test`; and the
browser tests, against the latest `main` of the backend with a throwaway PostgreSQL.
Both use standard runners without caches or artifacts, which is free for public
repositories.

## Project structure

```text
src/
├── app/          # Composition: router, routes, layouts, providers
├── features/     # Business capabilities
└── shared/       # Reusable UI primitives, utilities, styles and infrastructure
```

## Environment variables

Variables are declared in `.env.schema` and set in `.env`, which is never
committed. Varlock validates them when the app starts or builds, and stops with a
message naming each missing or invalid variable. It also generates `src/env.ts`.
`SITE_URL` defaults to `http://localhost:3001`. It is used in canonical URLs,
social previews, `robots.txt` and the sitemap, so set the real domain when
building and running in production.

| Variable   | Rule                                      |
| ---------- | ----------------------------------------- |
| `NODE_ENV` | `development`, `test` or `production`     |
| `API_URL`  | Required `http` or `https` URL of the API |
| `SITE_URL` | Public URL of this app; set it in prod    |

## Languages

English (default) and Spanish. Messages live in `messages/en.json` and
`messages/es.json`. The browser language applies on the first visit, and the
choice is stored in a cookie. Building requires network access, because Paraglide
downloads its message format plugin.

## UI components

shadcn/ui primitives live untouched in `src/shared/ui`. The application uses the
wrappers in `src/shared/adogtame-care-ui`, where all customization goes. See
[UI components](docs/ui-components.md).

## Documentation

- [Architecture](docs/architecture.md)
- [UI components](docs/ui-components.md)
- [Design](docs/design/README.md)
- [Coding standards and commits](docs/coding-standards.md)
- [Backend integration](docs/api-integration.md)
- [What the frontend needs from the backend](docs/backend-gaps.md)
- [Module documentation](docs/modules/README.md)
- [Instructions for AI agents](AGENTS.md)
