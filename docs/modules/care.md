# Care

## Purpose

Care routines of a pet (feeding, walks, hygiene and others), the record of each
time one is done, and their history.

## User flows

- The "Care" tab lists the routines with the progress of the current day or week
  and the latest days.
- Owners and collaborators of an active pet add and edit routines, and mark them as
  done with a date, a time and optional notes.
- The history shows what was done in the last 30 days, and can be filtered by
  routine and period.
- "Progress" adds up, for each routine, what was expected, done and missed over a
  period of up to 31 days, the last 30 by default.
- Care of an archived pet is read only.
- The dashboard lists, under "Pending today", the routines of every active pet that
  still have something to do, and lets them be marked as done there.
- "Care", in the sidebar, shows every routine of every active pet, grouped by pet,
  to mark them as done. Its history gathers the last 30 days of all of them.

## Routes

| Route                       | Notes                                          |
| --------------------------- | ---------------------------------------------- |
| `/pets/$petId/care`         | Routines                                       |
| `/pets/$petId/care/history` | History. Optional `routineId`, `from` and `to` |
| `/pets/$petId/care/report`  | Progress. Optional `from` and `to`             |
| `/care`                     | Routines of every active pet                   |
| `/care/history`             | Last 30 days of every active pet               |

`/dashboard` composes the pending block in `app`. The views across pets are composed
by `app/loaders`.

## Backend endpoints

Under `/pets/:petId/care/`:

| Endpoint                                  | Use                           |
| ----------------------------------------- | ----------------------------- |
| `GET`, `POST routines`                    | List and create               |
| `PATCH routines/:routineId`               | Edit                          |
| `POST routines/:routineId/activities`     | Mark as done                  |
| `GET activities?from=&to=&routineId=`     | History                       |
| `GET summary?from=&to=` (31 days at most) | Expected and completed counts |

## Structure

```text
src/features/care/
├── types/       # Routine unions, progress, history and form shapes
├── contracts/   # Routines, activities, summaries and inputs
├── schemas/     # Responses, server function inputs and the history address
├── constants/   # Weekdays and history length
├── mappers/     # Forms to bodies, progress, history and pending care
├── validations/ # Routine and activity forms, history period
├── messages/    # Labels, progress wording and errors
├── utils/       # Pending check and completion date
├── api/         # Fetching, request builders and server functions
├── queries/     # The cached overview and history of one pet
├── hooks/       # useRoutineForm, useActivityForm, useHistoryFilters
└── components/  # Routines, forms, history, progress, the pending block and the views across pets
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
- The history filters live in the address and are applied on the server. Unusable
  values are ignored. Without a start date it covers the 30 days up to the end date.
- The history loads at most 1,000 records, the most recent ones, and says so when
  it reaches that.
- Progress shows the counts of the backend. What was missed is added day by day, so
  doing more one day does not make up for another. The backend applies the current
  frequency to earlier days and counts today, and the page says so.
- Filters work on the history of one pet: the backend filters by pet, so the view
  across pets links to each one.
- "Pending" means the backend expects more than what was recorded, today or, for
  weekly routines without fixed days, this week. Daily work comes first, then by
  the earliest suggested time.
- The backend has no view across pets: the dashboard makes one request per active
  pet for its routines and another for their summary, which counts against the
  [rate limit](../api-integration.md#rate-limits-behind-the-bff).
- A pet that stopped being accessible is left out. Any other failure shows an error
  instead of a partial list.

## Testing

Form parsing, progress and its wording, history filters and date arithmetic. The pages were checked
against a running backend.
