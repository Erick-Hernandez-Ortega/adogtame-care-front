# Coding standards

This is the canonical list of rules. `AGENTS.md` and `.cursor/rules` summarize it.

Run `bun run check`, `bun run check-types` and `bun run test` before committing.
Biome enforces part of these rules; the rest are enforced by review.

## Language

- TypeScript only. No JavaScript source files.
- Write code, identifiers, comments, commits and documentation in English
  (`README.es.md` is the exception).
- User-facing text goes through internationalization: add the key to every file in
  `messages/` and call it as `m.key_name()`. Keys use snake_case, prefixed by area
  (`navigation_home`).

## Naming

| Element                                   | Convention            | Example                |
| ----------------------------------------- | --------------------- | ---------------------- |
| Files and directories                     | kebab-case            | `pet-profile-card.tsx` |
| Variables, functions, methods, properties | camelCase             | `selectedPet`          |
| Classes, interfaces, types, components    | UpperCamelCase        | `PetProfileCard`       |
| Compile-time or critical constants        | UPPER_UNDERSCORE_CASE | `MAX_PAGE_SIZE`        |
| Hooks                                     | `use` prefix          | `usePetList`           |

- Route files follow TanStack Router naming (`__root.tsx`, `$petId.tsx`).
- Booleans use an `is` or `has` prefix: `isArchived`, `hasSaved`.
- Collections use plural nouns.
- Use descriptive names; no abbreviations, including callback parameters.

## Types

- Always annotate variables, parameters and return types explicitly:

    ```ts
    let hasSaved: boolean = false;

    function formatPetName(name: string): string {
        return name.trim();
    }
    ```

- Exception: rely on inference when spelling out the type would be
  disproportionately complex (for example TanStack route or router objects).
  Never use `any` as a shortcut.
- Use `interface` for object shapes. Use `type` for unions, intersections,
  primitives, tuples, function signatures and everything else.
- Never use `any`. Use a precise type, a generic or `unknown` with narrowing.
- No `enum`: use `as const` objects and derived union types.
- Validate external data (API responses, forms, URL params) with Zod. Environment
  variables are validated by Varlock in `.env.schema`.

## Code organization

Each file goes in the folder that names its kind. Do not create `model/` folders.

| Folder         | Holds                                                             | File name        |
| -------------- | ----------------------------------------------------------------- | ---------------- |
| `types/`       | Exported types that are not contracts: unions, view and hook ones | `*.types.ts`     |
| `contracts/`   | Backend responses and bodies, and inputs of server functions      | `*.contract.ts`  |
| `schemas/`     | Every Zod schema                                                  | `*.schema.ts`    |
| `constants/`   | Exported limits and fixed values                                  | `*.constants.ts` |
| `definitions/` | Declarative descriptions that drive generic components            | by subject       |
| `mappers/`     | Conversions between shapes, such as form values into a body       | by function      |
| `validations/` | Rules that give early feedback                                    | by function      |
| `messages/`    | Functions returning translated text                               | by function      |
| `utils/`       | Pure logic that fits none of the above                            | by function      |
| `api/`         | Requests and server functions                                     | by function      |
| `queries/`     | Cached data: its key and the server function that brings it       | `*.query.ts`     |

- A schema that checks a contract is typed with it: `z.ZodType<PetSummary>`.
- Server functions declare no schema inline; they import it from `schemas/`.
- Component props, and types or constants private to a single file, stay in that
  file. Move them out once another file needs them.
- Tests sit next to the file they test.

## Code style

- Formatting is Biome's job: 4 spaces, single quotes, double quotes in JSX,
  trailing commas, 100 columns. This matches the backend.
- Always use braces for control flow.
- No nested or chained ternaries.
- Prefer self-explanatory code. Comment only non-obvious decisions or
  constraints, and never above imports.
- No barrel files (`index.ts` re-exports).

## React

- One component per file whenever it makes sense.
- Component files (`.tsx`) must not exceed 150 lines.
- Put logic in custom hooks; components focus on rendering.
- Use named exports. Default exports only where a tool requires them.
- SSR first: load data on the server unless there is a reason not to.
- Avoid `useEffect`. Consider first:

    | Need                                | Use instead                      |
    | ----------------------------------- | -------------------------------- |
    | Derived data                        | Compute during render            |
    | Fetching data                       | Route loaders and TanStack Query |
    | Reacting to a user action           | Event handlers                   |
    | Resetting state when a prop changes | A `key`                          |
    | Subscribing to an external store    | `useSyncExternalStore`           |

    When an effect is unavoidable (synchronizing with an external system), wrap it
    in a custom hook, clean it up and explain why it is needed.

- Every data view handles loading, error and empty states.
- Accessibility is required: semantic HTML, labelled controls, keyboard support
  and visible focus.

## UI components

- Use the wrappers in `src/shared/adogtame-care-ui`, never shadcn directly.
- Never edit `src/shared/ui` or `src/shared/lib/utils.ts`.
- Components with parts are compound (`Card.Header`).
- Document wrapper components and their props with JSDoc.

Full detail in [UI components](ui-components.md).

## Code excluded from the rules

Generated code is not linted or formatted: `route-tree.gen.ts`, `env.ts`,
`shared/i18n/paraglide`, the shadcn/ui primitives in `shared/ui` and
`shared/lib/utils.ts`.

## Testing

Vitest with Testing Library, in a jsdom environment. Run `bun run test`, not
`bun test`, which starts Bun's own runner.

- Colocate tests with the source as `*.test.ts` or `*.test.tsx`.
- Prioritize pure logic, then hooks and user-visible component behavior.
- Test behavior, not implementation details. Query by role and accessible name.
- Import `describe`, `it`, `expect` and `vi` from `vitest`; there are no globals.
- Control the locale with `overwriteGetLocale` and `overwriteSetLocale` from the
  Paraglide runtime.
- `vitest.config.ts` is separate from `vite.config.ts`: tests need neither the
  server nor environment variables. Shared setup lives in `src/shared/testing`.
- Do not test the shadcn primitives. Test wrappers when they add behavior.

### Browser tests

Playwright, in `e2e/`, run with `bun run test:e2e` as the
[README](../README.md#browser-tests) explains.

- Cover whole flows against the real backend; leave details to Vitest.
- Prepare data through the backend (`e2e/support/backend.ts`) and drive in the
  browser only what the test checks. Each test creates its own account.
- Open pages with `open`, which waits for the browser to take over, and import
  `test` from `support/fixtures`, which fails a test on any console error.
- CI runs them in a job of their own. It builds the backend with the backend's
  tools (pnpm), the one place where Bun is not used.

## Dependencies

- Use Bun. Do not use npm, Yarn or pnpm.
- Do not add a dependency without discussing the need first.

## Commits

[Conventional Commits](https://www.conventionalcommits.org), in English.

```text
type(scope): description
```

- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `build`, `ci`,
  `perf`, `style`, `revert`.
- The scope is optional; use the feature or area (`identity`, `health`, `shared`).
- Description in lowercase imperative form, without a trailing period.
- One coherent change per commit.
- Mark breaking changes with `!` and add a `BREAKING CHANGE:` footer if needed.

No commit hooks or commit linters are used.

This is a personal project: commit directly to `main`, without feature branches or
pull requests.
