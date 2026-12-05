# Pet management

## Purpose

Pets of an account. Listing and registration exist; profiles, collaborators,
invitations and archived pets are pending.

## User flows

- The dashboard shows the active pets the account owns or helps care for.
- Pets shared with the account as collaborator are labelled.
- With no pets, an empty state explains what will appear there and offers to add
  one.
- Add a pet: name, species, breed, sex, birth date (exact or approximate) and
  optionally color, distinctive marks and microchip. Then back to the dashboard
  with a confirmation.
- When the list cannot be loaded, the reason is shown with a retry action. An
  expired session goes back to login.

## Routes

| Route        | Notes                                   |
| ------------ | --------------------------------------- |
| `/dashboard` | Private. Composes this feature in `app` |
| `/pets/new`  | Private. Registration form              |

## Backend endpoints

`GET /pets?limit=100&cursor=…` returns `{ items, nextCursor }` with `id`, `name`,
`species`, `breed`, `sex`, `role` and `status`.

`POST /pets` registers a pet and makes the account its owner. `INVALID_PET` (422)
means the domain rejected the data.

## Structure

```text
src/features/pet-management/
├── model/       # Schemas, form parsing and validation, labels
├── api/         # fetchActivePets, createPet and their server functions
├── hooks/       # usePetRegistrationForm
└── components/  # Pet list and its states, registration page and form
```

## Decisions and limitations

- Every page of the list is requested, up to ten.
- Archived pets are filtered out here: the endpoint returns them too.
- The list carries no birth information, so cards show species and breed instead of
  age. Asking each profile would spend the shared
  [rate limit](../api-integration.md#rate-limits-behind-the-bff).
- There are no photos; the species illustrates the card.
- Cards are not links until the pet profile exists.
- Every breed is sent as `CUSTOM`: there is no catalog of known breeds.
- The birth date is required and cannot be later than today in UTC, as the backend
  decides it. Unknown birthdays are entered as approximate.

## Testing

Form parsing and validation, `fetchActivePets` and `createPet` with a fake backend,
the list with its states, and the form with the server function mocked.
