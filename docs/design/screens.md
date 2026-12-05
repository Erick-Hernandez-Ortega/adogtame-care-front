# Screens

Reference: [style-guide.webp](references/style-guide.webp). Update the status when
a screen is built.

| Screen        | Route                                   | Status      | Feature          |
| ------------- | --------------------------------------- | ----------- | ---------------- |
| Landing       | `/`                                     | Implemented | `landing`        |
| Login         | `/login`                                | Implemented | `identity`       |
| Registration  | `/register`                             | Implemented | `identity`       |
| Dashboard     | `/dashboard`                            | Partial     | `pet-management` |
| My pets       | `/pets`                                 | Implemented | `pet-management` |
| New pet       | `/pets/new`                             | Implemented | `pet-management` |
| Pet detail    | `/pets/$petId`                          | Implemented | `pet-management` |
| Collaborators | `/pets/$petId/members`                  | Implemented | `pet-management` |
| Invitation    | `/invitations/$invitationId`            | Implemented | `pet-management` |
| Health        | `/pets/$petId/health/$kind`             | Implemented | `health`         |
| Health (all)  | `/health/$kind`                         | Implemented | `health`         |
| Progress      | `/pets/$petId/care/report`              | Implemented | `care`           |
| Calendar      | `/calendar`                             | Implemented | `app`            |
| Care (all)    | `/care`, `/care/history`                | Implemented | `care`           |
| Care          | `/pets/$petId/care`, `.../care/history` | Implemented | `care`           |

## Landing

Header (logo, Home, Features, language, Log in, Sign up), hero with headline,
description, two actions and photo, four highlights, "Everything you need in one
place" with four tinted tiles, and a footer with a wave and the motto. See
[the module document](../modules/landing.md).

## Login

See [the module document](../modules/identity.md).

Centered column: logo, "Welcome back", "Log in to continue", email, password with
visibility toggle, primary button, link to registration, wave at the bottom.

## Registration

See [the module document](../modules/identity.md).

Same frame: "Create your account", short description, email, password with
visibility toggle, password rule checklist, primary button, link to login. The
backend rule is a length from 12 to 128 characters.

## Dashboard

Built: sidebar with home, my pets, health, care and calendar, greeting, three
summary tiles (active pets, pending routines and vaccines to attend), the pet list
and, in the place of upcoming activities, the care pending today and the upcoming
vaccines. Messages and settings are left out: the backend has nothing for them.

The tiles for health records and collaborators are left out: counting them takes
several requests per pet.

Dark indigo sidebar (`sidebar` tokens) with the active item marked, greeting, four
summary tiles (pets, health records, pending activities, collaborators), pet cards
and upcoming activities. On phones the sidebar becomes a menu.

## New pet

Not in the boards. Back link, title, a card with the fields, native radio buttons
for short choices, and cancel and save actions.

## Pet detail

Back link, photo, name, species and sex chips, edit action, tabs (Information,
Health, Care, History), a list of breed, color, sex and microchip, and a "Family
member since" banner.

## Care history

Not in the boards. A collapsible filter with the routine as native radio buttons and
two date pickers, above the list of what was done.

## Not supported by the backend

These appear in the boards and are **left out of the interface** until the backend
supports them. Do not fake them.

| Design element                             | Backend today                                                |
| ------------------------------------------ | ------------------------------------------------------------ |
| Google and GitHub login                    | No OAuth                                                     |
| Forgot password                            | No password reset                                            |
| Remember me                                | No refresh token; the session lasts as long as the token     |
| Full name and username on registration     | Only `email` and `password`                                  |
| Password rules: 8 chars, uppercase, number | 12 to 128 characters, no composition rules                   |
| User name and avatar, "Hello, Erick"       | No endpoint for the current user                             |
| Log out                                    | No endpoint; the frontend only deletes its session cookie    |
| Notifications, messages, search            | Not available                                                |
| Calendar events                            | No events: the calendar only places dates that exist         |
| Scheduled upcoming activities, reminders   | No reminders; check the care endpoints before designing this |
| Pet photos                                 | No uploads; use a placeholder by species                     |
| Pricing and FAQ                            | No plans; no content written                                 |

For the same reason the landing says "Only the people you choose have access"
instead of an absolute security claim, and "Activities and care history" instead
of reminders.
