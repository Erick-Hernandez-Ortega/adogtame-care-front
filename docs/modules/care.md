# Care

## Purpose

Care routines of a pet (feeding, walks, hygiene and others), the record of each
time one is done, and the recent history.

## User flows

- The "Care" tab lists the routines with the progress of the current day or week
  and the latest days.
- Owners and collaborators of an active pet add and edit routines, and mark them as
  done with a date, a time and optional notes.
- The history shows what was done in the last 30 days.
- Care of an archived pet is read only.
- The dashboard lists, under "Pending today", the routines of every active pet that
  still have something to do, and lets them be marked as done there.

## Routes

| Route                       | Notes    |
| --------------------------- | -------- |
| `/pets/$petId/care`         | Routines |
| `/pets/$petId/care/history` | History  |

`/dashboard` composes the pending block in `app`.

## Backend endpoints

Under `/pets/:petId/care/`:

| Endpoint                                  | Use                           |
| ----------------------------------------- | ----------------------------- |
| `GET`, `POST routines`                    | List and create               |
| `PATCH routines/:routineId`               | Edit                          |
| `POST routines/:routineId/activities`     | Mark as done                  |
| `GET activities?from=`                    | History                       |
| `GET summary?from=&to=` (31 days at most) | Expected and completed counts |

## Structure

```text
src/features/care/
├── types/       # Routine unions, progress and form shapes
├── contracts/   # Routines, activities, summaries and inputs
├── schemas/     # Responses and server function inputs
├── constants/   # Weekdays and history length
├── mappers/     # Forms to bodies, progress, history entries and pending care
├── validations/ # Routine and activity forms
├── messages/    # Labels, progress wording and errors
├── utils/       # Pending check and completion date
├── api/         # Fetching, request builders and server functions
├── hooks/       # useRoutineForm, useActivityForm
└── components/  # Routines, forms, history and the pending block
```

## Decisions and limitations

- The backend counts what is expected and completed; the frontend only picks the
  current day, or the week for weekly routines without fixed days, in the time zone
  of the routine.
- Nothing is expected in the week such a routine is created, so that week shows only
  what was done.
- A new routine takes the time zone of the browser; editing keeps the stored one.
  Activities are recorded and shown in the time zone of whoever recorded them.
- Weekdays apply to weekly routines only.
- The backend cannot delete routines or activities, and there is no way to correct
  an activity.
- Suggested times are informative: there are no reminders.
- "Pending" means the backend expects more than what was recorded, today or, for
  weekly routines without fixed days, this week. Daily work comes first, then by
  the earliest suggested time.
- The backend has no view across pets: the dashboard makes one request per active
  pet for its routines and another for their summary, which counts against the
  [rate limit](../api-integration.md#rate-limits-behind-the-bff).
- A pet that stopped being accessible is left out. Any other failure shows an error
  instead of a partial list.

## Testing

Form parsing, progress and its wording, and date arithmetic. The pages were checked
against a running backend.
