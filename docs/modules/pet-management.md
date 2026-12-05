# Pet management

## Purpose

Pets of an account. Only listing exists: registration of pets, profiles,
collaborators, invitations and archived pets are pending.

## User flows

- The dashboard shows the active pets the account owns or helps care for.
- Pets shared with the account as collaborator are labelled.
- With no pets, an empty state explains what will appear there.
- When the list cannot be loaded, the reason is shown with a retry action. An
  expired session goes back to login.

## Routes

| Route        | Notes                                   |
| ------------ | --------------------------------------- |
| `/dashboard` | Private. Composes this feature in `app` |

## Backend endpoints

`GET /pets?limit=100&cursor=…` returns `{ items, nextCursor }` with `id`, `name`,
`species`, `breed`, `sex`, `role` and `status`.

## Structure

```text
src/features/pet-management/
├── model/       # PetSummary schema and labels
├── api/         # fetchActivePets (framework free) and the listPets server function
└── components/  # PetCollection, PetCard and its empty and error states
```

## Decisions and limitations

- Every page of the list is requested, up to ten.
- Archived pets are filtered out here: the endpoint returns them too.
- The list carries no birth information, so cards show species and breed instead of
  age. Asking each profile would spend the shared
  [rate limit](../api-integration.md#rate-limits-behind-the-bff).
- There are no photos; the species illustrates the card.
- Cards are not links until the pet profile exists.

## Testing

`fetchActivePets` with a fake backend (pagination, archived pets, errors) and the
list with its empty and error states.
