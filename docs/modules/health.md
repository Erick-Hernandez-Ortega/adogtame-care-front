# Health

## Purpose

Health records of a pet: weight, vaccinations, medications, allergies, medical
conditions and veterinary visits.

## User flows

- The "Health" tab of a pet shows one kind of record at a time.
- Owners and collaborators add, correct and delete records of an active pet.
  Deleting asks for confirmation; it is meant for mistakes.
- Medications in progress can be completed or discontinued, and reopened. Correcting
  an ended one includes its end date and, if discontinued, the reason.
- Medical conditions can be marked resolved, and reopened.
- Records of an archived pet are read only.
- The dashboard lists, under "Upcoming vaccines", the next doses of every active
  pet that are late or due within 30 days.

## Routes

| Route                       | Notes               |
| --------------------------- | ------------------- |
| `/pets/$petId/health`       | Redirects to weight |
| `/pets/$petId/health/$kind` | One kind of record  |

`$kind` is `weight`, `vaccinations`, `medications`, `allergies`, `conditions` or
`visits`.

`/dashboard` composes the upcoming vaccines block in `app`.

## Backend endpoints

Under `/pets/:petId/health/`: `weight-records`, `vaccination-records`,
`medications`, `allergies`, `medical-conditions` and `veterinary-visits`. All offer
list, create, `PATCH` and `DELETE`. Also `medications/:id/{complete,discontinue,reopen}`
and `medical-conditions/:id/{resolve,reopen}`.

## Structure

```text
src/features/health/
├── types/       # Record kinds, fields and form state
├── contracts/   # Records and server function inputs
├── schemas/     # Records and inputs
├── constants/   # Text limits and how far ahead doses are announced
├── definitions/ # HEALTH_KINDS and one file per kind
├── mappers/     # Form to values and upcoming vaccines
├── validations/ # A record field
├── messages/    # Options, status labels, due dates and errors
├── utils/       # Kind guard and date description
├── api/         # Request builders, fetching and server functions
├── queries/     # The cached records of one pet and kind
├── hooks/       # useRecordForm
└── components/  # One page, list, card and form for every kind, and upcoming vaccines
```

## Decisions and limitations

- The six kinds share one set of components. Each kind is described by data in
  `definitions/`: its fields, how a record reads and its changes of state. Add a
  field there, not in a component.
- Creating omits empty fields; correcting sends them as `null`, which clears them.
- Properties that depend on the state are `correctionFields` of a kind. They are
  sent only when the form offered them, as the backend rejects them otherwise.
- Past events cannot be dated after today in UTC. Planned dates can.
- Weights are sent as decimal text, as the backend stores them; a decimal comma is
  accepted.
- Only one form is open at a time.
- Only the latest application of each vaccine says when the next dose is due, so
  recording a new one replaces the earlier date, even without a next date of its
  own. Vaccine names are free text: they match ignoring case and extra spaces, so
  a differently written name counts as another vaccine.
- Late doses stay listed until a newer application is recorded or the date is
  changed. "Today" is the UTC date, as for the other health dates.
- The backend has no view across pets: the dashboard asks for the vaccinations of
  each active pet, which counts against the
  [rate limit](../api-integration.md#rate-limits-behind-the-bff).
- There are no charts, notifications or attachments.

## Testing

Form parsing, request building and which doses are upcoming. The pages were checked against a running backend.
