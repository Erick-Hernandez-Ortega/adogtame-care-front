# Calendar

## Purpose

What the next days hold for the active pets. It is not a business capability of its
own: it composes [care](care.md) and [health](health.md), so it lives in `app`.

## User flows

- "Calendar", in the sidebar, lays out today and the six days after it: the routines
  expected each day, with today's progress, vaccine doses and the planned end of
  medications in progress.
- Doses and planned ends already behind are listed first.
- Routines counted by week appear as goals of the current week.
- Dated entries up to 30 days ahead follow the seven days.
- Each entry links to the page of its pet where it is managed.

## Routes

| Route       | Notes   |
| ----------- | ------- |
| `/calendar` | Private |

## Backend endpoints

It uses no endpoint of its own. For each active pet it reads the routines, the care
summary of the coming days, the vaccinations and the medications.

## Structure

```text
src/app/
├── routes/_private/calendar.tsx
├── loaders/load-calendar.ts
├── mappers/    # The agenda, its dated entries and its routines
├── layouts/    # calendar-page and agenda-*
├── types/      # agenda.types.ts
└── constants/  # How many days and how far ahead
```

## Decisions and limitations

- The backend has no events or reminders. The calendar only places dates that exist:
  next doses, planned ends and the days on which routines are expected. Nothing can
  be added from it, and it sends no notifications.
- The expected counts of coming days come from the backend summary, with the current
  frequency of each routine.
- "Today" is the date in the time zones of the routines (the earliest one), or the
  UTC date without any.
- A routine counted by week expects nothing in the week it is created, so it appears
  from the following one.
- Each active pet costs four requests when nothing is cached, which counts against
  the [rate limit](../api-integration.md#rate-limits-behind-the-bff).

## Testing

How the agenda is built, and the page in the browser.
