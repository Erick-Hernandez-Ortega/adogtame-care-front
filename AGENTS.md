# Adogtame Care Frontend

## Context

Web frontend for Adogtame Care, a pet care management application for owners and
their collaborators. It consumes the existing NestJS REST API
([backend repository](https://github.com/Erick-Hernandez-Ortega/adogtame-care-backend)).
It is also a software engineering learning project.

Current state: base setup, internationalization, UI wrappers, tests, the backend
client with session handling, the design system, the public landing page, identity (registration, login, logout,
protected area) and pet management (list, registration, profile, editing,
archiving, collaborators and invitations), the health records of a pet, its care
routines, history and progress, a dashboard with summary tiles, the care pending today
and upcoming vaccines, and sidebar sections across pets: my pets, health, care and a
calendar.

## Read before working

- [docs/architecture.md](docs/architecture.md)
- [docs/coding-standards.md](docs/coding-standards.md), the canonical rules
- [docs/api-integration.md](docs/api-integration.md)
- [docs/ui-components.md](docs/ui-components.md) before writing UI
- [docs/design](docs/design/README.md) before designing or styling a screen
- `docs/modules/<feature>.md` for the feature being changed, if it exists

## Stack

TanStack Start (SSR), TanStack Router, TanStack Query, React 19, TypeScript, Tailwind CSS 4,
shadcn/ui, Zod, Varlock, Paraglide JS, Vitest, Biome, Bun. Single application, not a monorepo.

## Commands

```bash
bun install
bun run dev          # http://localhost:3001
bun run check        # format and lint, applying safe fixes
bun run check-types  # build and type check
bun run test         # Vitest (not `bun test`)
bun run test:e2e     # Playwright, needs a local backend (see README)
```

Run `check`, `check-types` and `test` after changing code. GitHub Actions repeats
them (with `lint`, which changes nothing) on every push to `main`, and runs the
browser tests against the latest backend. Keep CI free: standard runners only.

## Non-negotiable rules

- Screaming Architecture: `app -> features -> shared`. Features do not import each
  other.
- Inside a feature, split code by kind (`types`, `contracts`, `schemas`,
  `mappers`, `validations`, `messages`, `constants`, `utils`...). Never create
  `model` folders.
- The backend is the source of truth. No second backend, database, ORM or
  authentication system, and no invented business functionality.
- The browser never calls the API directly; go through the BFF.
- SSR first. Avoid `useEffect`.
- Never edit shadcn code (`src/shared/ui`, `src/shared/lib/utils.ts`). Use and
  customize the wrappers in `src/shared/adogtame-care-ui`; they are compound
  components with JSDoc on their props.
- Explicit types everywhere reasonable, never `any`, no `enum`.
- `interface` for object shapes, `type` for everything else.
- kebab-case files, camelCase members, UpperCamelCase types and components,
  UPPER_UNDERSCORE_CASE critical constants.
- One component per file, at most 150 lines; logic in custom hooks.
- Follow the design system: color and font tokens only, light theme, and no UI for
  capabilities the backend lacks.
- Indexable pages define their metadata with `shared/seo` and are listed in
  `PUBLIC_PATHS`; other pages set `noindex`.
- No hardcoded user-facing text: English (default) and Spanish, in `messages/`.
- Environment variables are declared in `.env.schema` (Varlock).
- Conventional Commits in English, directly on `main`: no branches or pull
  requests.

## Agent behavior

- Implement only the requested scope.
- Do not install dependencies without explicit approval.
- Discuss and justify significant structural changes before making them.
- Report ambiguities that affect architecture or product behavior instead of
  deciding silently.
- No placeholder code or empty directories for future features.
- Do not refactor unrelated code.
- Keep documentation up to date; `README.md` and `README.es.md` stay in sync.
