# Architecture

## Project overview

Adogtame Care is a pet care management application for pet owners and their
trusted collaborators. This frontend is a standalone application that consumes
the existing [Adogtame Care Backend](https://github.com/Erick-Hernandez-Ortega/adogtame-care-backend)
REST API.

Users should be able to manage their pets, track health records, manage daily
care routines, collaborate with other caregivers and review history. The
experience must be intuitive, accessible, responsive and maintainable.

## Functional areas

| Feature          | Scope                                                                               |
| ---------------- | ----------------------------------------------------------------------------------- |
| `identity`       | Registration, login, session, access to authenticated areas                         |
| `pet-management` | Pets, profiles, ownership and collaborators, invitations, archived pets             |
| `health`         | Weight, vaccinations, allergies, medical conditions, medications, veterinary visits |
| `care`           | Routines, activities, completion, history, summaries                                |

These areas mirror the backend capabilities. Do not invent business functionality
and do not duplicate backend responsibilities.

`landing` is also a feature: the public, presentation only home page.

## Screaming Architecture

The code is organized around business capabilities, not technical layers.

```text
src/
├── app/                 # Application composition
│   ├── routes/          # TanStack Router file-based routes (thin)
│   ├── layouts/         # Page frames and their composition
│   ├── guards/          # Route access rules
│   ├── loaders/         # Loaders that combine several features
│   ├── mappers/         # Data composed from several features
│   ├── constants/       # Fixed values of the composition layer
│   ├── query/           # The Query cache
│   ├── types/           # Types of the composition layer
│   ├── router.tsx
│   ├── start.ts         # Request middleware (CSRF)
│   └── server.ts        # Server entry (locale middleware)
├── features/            # One directory per business capability
│   └── <feature>/
│       ├── types/       # Frontend types: unions, view state, form and hook shapes
│       ├── contracts/   # Shapes exchanged with the backend and server functions
│       ├── schemas/     # Zod schemas
│       ├── constants/   # Limits and fixed values
│       ├── definitions/ # Declarative descriptions, such as the health record kinds
│       ├── mappers/     # Conversions from one shape into another
│       ├── validations/ # Early feedback rules
│       ├── messages/    # Translated labels, descriptions and error messages
│       ├── utils/       # Other pure logic
│       ├── seo/         # Page metadata of public pages
│       ├── api/         # Backend access and server functions
│       ├── queries/     # What can be cached: its key and how to ask for it
│       ├── hooks/       # React hooks holding view logic
│       └── components/  # Presentation
└── shared/              # Genuinely reusable code
    ├── adogtame-care-ui/ # UI components used by the app (wrappers)
    ├── ui/              # shadcn/ui primitives, never edited
    ├── testing/         # Test setup
    ├── api/             # Backend HTTP client, results and the action hook
    ├── query/           # Loading through the cache
    ├── date/            # Civil date helpers
    ├── form/            # Reading and focusing form fields
    ├── session/         # Session cookie
    ├── seo/             # Page head, robots.txt and sitemap builders
    ├── i18n/            # Generated Paraglide runtime and messages
    ├── lib/             # Utilities
    └── styles/          # Global styles and design tokens
```

Create a directory only when there is code for it; no empty folders or placeholder
abstractions. Folders say what kind of code they hold: there is no catch-all
`model/` folder. The concerns inside `shared` (`api`, `session`, `seo`) separate
their `types`, `contracts`, `schemas` and `constants` in the same way, and so do
the wrappers that publish a data type (`choice.types.ts`). See
[where code goes](coding-standards.md#code-organization).

## Dependency rules

```text
app  ->  features  ->  shared
```

- `shared` imports neither `features` nor `app`. Enforced by Biome.
- Only `shared/adogtame-care-ui` imports shadcn primitives. Enforced by Biome. See
  [UI components](ui-components.md).
- `features` do not import `app`. Enforced by Biome.
- A feature does not import another feature. Compose them in `app`; move code to
  `shared` only when it is truly generic. Enforced by review.
- Within a feature: `components -> hooks -> queries -> api -> pure code`. The other folders
  hold pure code: they never import `api`, `hooks` or `components`, and have no
  runtime dependency on React or TanStack.
- Route files only wire things together: params, loaders, guards and the page
  component.

## Backend for Frontend

The browser never calls the backend directly. TanStack Start server functions act
as a Backend for Frontend (BFF).

```mermaid
flowchart LR
    Browser -->|server functions, session cookie| Start[TanStack Start server]
    Start -->|REST, Bearer token| API[Adogtame Care Backend]
    API --> DB[(PostgreSQL)]
```

Reasons: the backend does not enable CORS, the access token stays out of reach of
client JavaScript, and SSR can load authenticated data.

The BFF only forwards requests, manages the session cookie and adapts responses.
It holds no business rules, no database and no authentication system of its own.

## Session

- After login, `startSession` stores the access token in the `adogtame_session`
  cookie: `HttpOnly`, `Secure` in production, `SameSite=Lax`, expiring with the
  token. The token is not additionally encrypted: scripts cannot read it and the
  backend verifies its signature.
- There is no refresh token. When the backend answers `UNAUTHENTICATED`, the
  server client clears the cookie and the loader redirects to login.
- Private pages are children of the `_private` layout route, which requires a
  session and sets `noindex`. Loaders pass their result to
  `app/guards/ensure-loaded`, which handles an ended session and unknown pets.
- Logout means `endSession`.
- Server functions are protected against CSRF by the middleware in
  `src/app/start.ts`; cross site requests receive `403`.
- Route guards improve the experience; the backend remains the security boundary.

## Rendering and data

- SSR first. Initial data is loaded in route loaders on the server.
- Prefer derived state and event handlers over effects. See
  [coding standards](coding-standards.md#react).
- Keep server and client output identical to avoid hydration errors, especially
  with dates, time zones and locale.

- Server functions return an `ApiResult`: data, or the backend error code.

### Caching

Loaders ask through TanStack Query, so the browser reuses what it already has. The
router still decides when to load; Query decides whether the server must be asked.

- Each feature describes its data in `queries/`. Keys about a pet start with
  `buildPetKey(petId)`, so pages that show the same data share it.
- Loaders call `loadQuery`. Opening a page accepts data up to one minute old. When
  the page already shown loads again, as after a change, data lasts five minutes,
  so only what the change invalidated is asked for. Failures are never reused.
- Changes go through `useApiAction`. By default it invalidates everything; a
  narrower key, such as the care of one pet, asks for less. Narrow it only when the
  change cannot show anywhere else.
- Changes made by a collaborator can take up to a minute to appear, or up to five
  on a page that stays open while other things are changed.
- The server creates a new cache for every request. What it loads travels to the
  browser with the page.
- The browser cache is emptied when logging in, registering, logging out, when the
  session ends, and when the session turns out to be of another account.

## Technology independence

- Business rules belong to the backend.
- Frontend logic that does not need rendering lives in the pure folders of a
  feature, in plain TypeScript.
- HTTP details are encapsulated in `api`; components never build requests.
- Server functions are thin adapters over a framework-free HTTP client.
- Framework imports stay in `app`, `components`, `hooks` and those adapters.

Changing the framework may require adapting presentation, not rewriting logic.

## Internationalization

The application is internationalized from the start with
[Paraglide JS](https://paraglidejs.com), which compiles typed message functions.

- Locales: English (`en`, base) and Spanish (`es`).
- Resolution order: cookie, then the browser language, then English. URLs carry no
  locale.
- The server entry runs the Paraglide middleware, so SSR renders the right
  language. `setLocale` stores the cookie and reloads the page.
- Messages live in `messages/<locale>.json`; the code in
  `src/shared/i18n/paraglide` is generated and not committed.
- No hardcoded user-facing text in components, including labels, errors,
  `aria-label` values and page titles.
- Format dates and numbers with `Intl`.
- Translate backend errors by their `code`; do not display the backend `message`.

## SEO

- Public pages define `head` in their route with `buildPageHead` from
  `shared/seo`: title, description, canonical URL, Open Graph, Twitter card and,
  when it applies, JSON-LD. Texts are messages. Structured data describes only what
  exists: no prices or ratings.
- Add each new public page to `PUBLIC_PATHS`, which feeds `/sitemap.xml`.
  `/robots.txt` and the sitemap are server routes.
- `SITE_URL` builds absolute URLs. It is public and inlined into the client at
  build time, so production needs it both when building and running.
- Limitation: URLs carry no locale, so crawlers and social previews, which usually
  send no language, see the English page. Indexing Spanish separately would require
  localized URLs; decide that before relying on search traffic in Spanish.
- The social image is `public/images/social-cover.jpg` (1200x630, in English).

## Configuration

Environment variables are declared and validated with Varlock in `.env.schema`.
An invalid or missing variable stops startup and build. Do not add a second
validation layer for them.

## Principles

SOLID, Clean Code, separation of concerns, high cohesion, low coupling and
testability, applied where they add practical value. Every abstraction must solve
an identifiable problem.

## Development approach

Implement incrementally. Discuss and justify architectural decisions before
significant structural changes, and do not add libraries or patterns just because
they are popular.

## Decisions

| Decision                          | Reason                                                       |
| --------------------------------- | ------------------------------------------------------------ |
| Single application, no monorepo   | There is one app here; a split would happen in another repo. |
| Screaming Architecture            | The structure shows what the product does.                   |
| BFF with `HttpOnly` cookie        | No CORS, safer token storage, authenticated SSR.             |
| Internationalization from day one | Retrofitting translations is expensive.                      |
| Locale in a cookie, not in URLs   | A private application does not need localized URLs for SEO.  |
| Crawler files as server routes    | Their absolute URLs depend on the environment.               |
| Varlock validates the environment | It already validates types and required values.              |
| Wrappers over untouched shadcn    | Primitives can be updated without losing our changes.        |
| Self hosted fonts                 | No requests to third parties on each visit.                  |
| Light theme only                  | The design defines no dark theme.                            |
