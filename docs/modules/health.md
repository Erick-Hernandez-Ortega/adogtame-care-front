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
- With two weights or more, the weight page draws them over time. Pointing at,
  tapping or focusing the chart reads each one.
- The dashboard lists, under "Upcoming vaccines", the next doses of every active
  pet that are late or due within 30 days.
- "Health", in the sidebar, shows one kind of record of every active pet, to read.
  Each pet links to its own page, where records are added and changed. Vaccines is
  the first tab and starts with the upcoming doses.

## Routes

| Route                       | Notes                 |
| --------------------------- | --------------------- |
| `/pets/$petId/health`       | Redirects to weight   |
| `/pets/$petId/health/$kind` | One kind of record    |
| `/health`                   | Redirects to vaccines |
| `/health/$kind`             | One kind, every pet   |

`$kind` is `weight`, `vaccinations`, `medications`, `allergies`, `conditions` or
`visits`.

`/dashboard` composes the upcoming vaccines block in `app`. The views across pets
are composed by `app/loaders`.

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
└── components/  # One page, list, card and form for every kind, upcoming vaccines, the view across pets and the weight chart
```

## Decisions and limitations

- The six kinds share one set of components. Each kind is described by data in
  `definitions/`: its fields, how a record reads and its changes of state. Add a
  field there, not in a component.
- Creating omits empty fields; correcting sends them as `null`, which clears them.
- Properties that depend on the state are `correctionFields` of a kind. They are
  sent only when the form offered them, as the backend rejects them otherwise.
- Past events cannot be dated after today in UTC. Planned dates can.
- The forms explain the orders the backend requires between dates (`dateRules` of a
  kind or a change of state): a next dose after the application, a planned end not
  before the start, and a completed medication not ending before it started. A
  discontinued one may.
- Weights are sent as decimal text, as the backend stores them; a decimal comma is
  accepted.
- Only one form is open at a time.
- Across pets, records that matter today are all listed: every allergy, the
  medications in progress and the active conditions (`isCurrent` of a kind). Weight,
  vaccines and visits show the latest three of each pet, and the page says how many
  more there are.
- One kind is shown at a time because the backend has no view across pets: each tab
  asks once per pet.
- Only the latest application of each vaccine says when the next dose is due, so
  recording a new one replaces the earlier date, even without a next date of its
  own. Vaccine names are free text: they match ignoring case and extra spaces, so
  a differently written name counts as another vaccine.
- Late doses stay listed until a newer application is recorded or the date is
  changed. "Today" is the UTC date, as for the other health dates.
- The backend has no view across pets: the dashboard asks for the vaccinations of
  each active pet, which counts against the
  [rate limit](../api-integration.md#rate-limits-behind-the-bff).
- The weight chart is plain SVG and HTML, without a charting library. Time runs to
  scale; the weight axis does not start at zero. Dots are hidden beyond 30 weights,
  except the one being read and the latest. The records below it are its table.
- There are no notifications or attachments.

## Testing

Form parsing, request building and which doses are upcoming. The pages were checked against a running backend.
