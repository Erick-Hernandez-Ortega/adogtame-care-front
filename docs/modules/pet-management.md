# Pet management

## Purpose

Pets of an account: listing, registration, profile, editing, archiving, the people
who care for them and invitations.

## User flows

- The dashboard shows the active pets the account owns or helps care for, followed
  by their [pending care](care.md) and [upcoming vaccines](health.md).
- Pets shared with the account as collaborator are labelled.
- "My pets", in the sidebar, lists every pet, with the archived ones apart. With
  more than one, a search narrows them by name, breed or species, ignoring case and
  accents. It filters what is loaded: the backend has no search.
- With no pets, an empty state explains what will appear there and offers to add
  one.
- Add a pet: name, species, breed, sex, birth date (exact or approximate) and
  optionally color, distinctive marks and microchip. Then back to the dashboard
  with a confirmation.
- A card opens the profile: every stored detail and the age. An unknown or
  inaccessible pet shows the not found page.
- Owners of an active pet edit the profile. Emptying an optional field clears it.
- Owners archive a pet after confirming, and restore it. Archived pets are folded
  under the list on the dashboard; nothing is deleted.
- Everyone with access sees the members. Owners of an active pet make a
  collaborator an owner or remove another member. Anyone can leave, except the last
  owner. Every one of these asks for confirmation.
- Owners of an active pet invite a collaborator by email and get a link to send,
  which they can cancel. The invited person opens it, logs in or signs up with that
  email, and accepts or rejects.
- When the list cannot be loaded, the reason is shown with a retry action. An
  expired session goes back to login.

## Routes

| Route                        | Notes                                   |
| ---------------------------- | --------------------------------------- |
| `/dashboard`                 | Private. Composes this feature in `app` |
| `/pets`                      | Private. Every pet                      |
| `/pets/new`                  | Private. Registration form              |
| `/pets/$petId`               | Private. Profile; loads the pet         |
| `/pets/$petId/edit`          | Private. Edit form                      |
| `/pets/$petId/members`       | Private. Collaborators                  |
| `/invitations/$invitationId` | Private. Answer an invitation           |

## Backend endpoints

`GET /pets?limit=100&cursor=…` returns `{ items, nextCursor }` with `id`, `name`,
`species`, `breed`, `sex`, `role` and `status`.

`POST /pets` registers a pet and makes the account its owner. `INVALID_PET` (422)
means the domain rejected the data.

`GET /pets/:petId` returns the profile. `PATCH /pets/:petId` corrects it: omitted
fields are kept and `null` clears optional texts.

`POST /pets/:petId/archive` and `/restore` answer without content.

`GET /pets/:petId/members`, `POST …/members/:membershipId/promote`,
`DELETE …/members/:membershipId` and `POST /pets/:petId/leave` manage members.

`POST /pets/:petId/invitations` creates an invitation;
`POST /pet-invitations/:invitationId/{accept,reject,cancel}` answers it.

## Structure

```text
src/features/pet-management/
├── types/       # Pet unions, member and form shapes
├── contracts/   # Pets, members, invitations and request inputs
├── schemas/     # Responses, bodies and server function inputs
├── constants/   # Text limits
├── mappers/     # Forms to bodies and back, members
├── validations/ # Pet form
├── messages/    # Age, labels and error messages
├── utils/       # Who may manage a pet
├── api/         # Framework free requests and their server functions
├── queries/     # The cached list, profile and members
├── hooks/       # usePetForm
└── components/  # List, profile, and the form shared by registration and edit
```

## Decisions and limitations

- Every page of the list is requested, up to ten.
- The backend neither lists nor describes invitations, nor sends them. The link is
  shown once, can only be cancelled while shown, and the invited person does not see
  the pet's name before accepting.
- The endpoint returns archived pets too; the dashboard separates them.
- There is no `/me` endpoint, so the BFF reads the account id of the access token to
  mark which member is the user. Account ids never reach the browser, and the
  backend still authorizes every change.
- The list carries no birth information, so cards show species and breed instead of
  age. Asking each profile would spend the shared
  [rate limit](../api-integration.md#rate-limits-behind-the-bff).
- There are no photos; the species illustrates the card.
- A breed typed here is sent as `CUSTOM`: there is no catalog of known breeds. An
  untouched breed keeps its kind when editing.
- Birth dates are picked from a calendar with month and year selectors.
- The birth date is required and cannot be later than today in UTC, as the backend
  decides it. Unknown birthdays are entered as approximate.

## Testing

Form parsing, validation and age, `fetchPets` and `createPet` with a fake
backend, the list with its states, and the form with the server function mocked.
