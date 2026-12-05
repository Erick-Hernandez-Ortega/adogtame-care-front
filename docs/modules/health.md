# Health

## Purpose

Health records of a pet: weight, vaccinations, medications, allergies, medical
conditions and veterinary visits.

## User flows

- The "Health" tab of a pet shows one kind of record at a time.
- Owners and collaborators add, correct and delete records of an active pet.
  Deleting asks for confirmation; it is meant for mistakes.
- Medications in progress can be completed or discontinued, and reopened.
- Medical conditions can be marked resolved, and reopened.
- Records of an archived pet are read only.

## Routes

| Route                       | Notes               |
| --------------------------- | ------------------- |
| `/pets/$petId/health`       | Redirects to weight |
| `/pets/$petId/health/$kind` | One kind of record  |

`$kind` is `weight`, `vaccinations`, `medications`, `allergies`, `conditions` or
`visits`.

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
├── constants/   # Text limits
├── definitions/ # HEALTH_KINDS and one file per kind
├── mappers/     # Form to values
├── validations/ # A record field
├── messages/    # Options, status labels and errors
├── utils/       # Kind guard and date description
├── api/         # Request builders, fetching and server functions
├── hooks/       # useRecordForm
└── components/  # A single page, list, card and form for every kind
```

## Decisions and limitations

- The six kinds share one set of components. Each kind is described by data in
  `definitions/`: its fields, how a record reads and its changes of state. Add a
  field there, not in a component.
- Creating omits empty fields; correcting sends them as `null`, which clears them.
- Past events cannot be dated after today in UTC. Planned dates can.
- Weights are sent as decimal text, as the backend stores them; a decimal comma is
  accepted.
- Only one form is open at a time.
- There are no charts, reminders or attachments.

## Testing

Form parsing and request building. The pages were checked against a running backend.
