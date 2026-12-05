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

## Status

Early setup. The base application and the project documentation exist; no
functional area has been implemented yet.

## Planned functionality

| Area           | Capabilities                                                                        |
| -------------- | ----------------------------------------------------------------------------------- |
| Identity       | Registration, login, session management, protected areas                            |
| Pet Management | Pets, profiles, owners and collaborators, invitations, archived pets                |
| Health         | Weight, vaccinations, allergies, medical conditions, medications, veterinary visits |
| Care           | Care routines, activities, completion, history, summaries                           |

## Tech stack

- [TanStack Start](https://tanstack.com/start) (SSR) with TanStack Router and React 19
- TypeScript in strict mode
- Tailwind CSS 4 and shadcn/ui primitives (Base UI)
- Zod for validation, Varlock for environment variables
- Biome for linting and formatting
- Bun as package manager

## Getting started

Requirements: Bun 1.4 or later, and a running instance of the backend (see its
README; it listens on `http://localhost:3000` by default).

```bash
bun install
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
| `bun run lint`         | Runs Biome without modifying files.               |
| `bun run check`        | Runs Biome and applies safe fixes and formatting. |
| `bun run env:generate` | Regenerates `src/env.ts` from `.env.schema`.      |

## Project structure

```text
src/
├── app/          # Composition: router, routes, layouts, providers
├── features/     # Business capabilities (created as they are implemented)
└── shared/       # Reusable UI primitives, utilities, styles and infrastructure
```

## Environment variables

Variables are declared in `.env.schema`. Varlock validates them and generates
`src/env.ts` during installation. Commit the schema; never commit `.env` files.

## UI primitives

shadcn/ui components live in `src/shared/ui`. Add more with:

```bash
bunx shadcn@latest add dialog table
```

## Documentation

- [Architecture](docs/architecture.md)
- [Coding standards and commits](docs/coding-standards.md)
- [Backend integration](docs/api-integration.md)
- [Module documentation](docs/modules/README.md)
- [Instructions for AI agents](AGENTS.md)
