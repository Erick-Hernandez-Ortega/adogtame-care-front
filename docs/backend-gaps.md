# What the frontend needs from the backend

Functions the frontend could offer, or offers through a workaround, that the
[backend](https://github.com/Erick-Hernandez-Ortega/adogtame-care-backend) does not
support yet. Reviewed on 2026-12-05 against its commit `92106ab`.

The routes proposed here are suggestions, not contracts: the backend decides its
own design. Until something exists there, the frontend does not fake it.

## Summary

| #   | Need                                    | Today                    | Priority                |
| --- | --------------------------------------- | ------------------------ | ----------------------- |
| 1   | Rate limits per real client             | Shared by every user     | High, before any deploy |
| 2   | List and cancel pending invitations     | A lost link blocks       | High                    |
| 3   | Describe and list received invitations  | Only the link            | High                    |
| 4   | Password recovery and change            | Missing                  | High, before real users |
| 5   | Current account and user name           | Read from the token      | Medium                  |
| 6   | Reads across pets                       | Several requests per pet | Medium                  |
| 7   | Delete routines, correct activities     | Missing                  | Medium                  |
| 8   | Birth information in the pet list       | Cards show no age        | Medium, small change    |
| 9   | Logout and session renewal              | Cookie deleted only      | Medium                  |
| 10  | Send invitations by email               | The owner sends the link | Medium                  |
| 11  | Pet photos                              | Icon by species          | Low                     |
| 12  | Reminders, notifications and own events | Missing                  | Low, larger             |
| 13  | Social login, messages, global search   | Missing                  | Low                     |

Some [smaller improvements](#smaller-improvements) are listed at the end.

## Screens that work with limitations

### 1. Rate limits per real client

- **Today:** every call comes from the frontend server, so with the default limits
  all users share 100 requests per minute, and 10 on authentication. See
  [rate limits behind the BFF](api-integration.md#rate-limits-behind-the-bff).
- **Needed:** trust the proxy in front of the API and take the client address it
  forwards, or limit by account on authenticated routes.
- **Then in the frontend:** forward the client address from the BFF.

### 2. List and cancel pending invitations

- **Today:** the link is shown once, and it can only be cancelled while shown. If it
  is lost, inviting the same email again answers `INVITATION_ALREADY_PENDING` until
  the invitation expires, seven days later.
- **Needed:** `GET /pets/:petId/invitations` for owners, with id, email, status and
  expiry. Cancelling already exists.
- **Then in the frontend:** a pending list on the collaborators page, to copy the
  link again or cancel.

### 3. Describe and list received invitations

- **Today:** the invited person does not see the pet's name or who invites before
  accepting, and finds the invitation only through the link.
- **Needed:** `GET /pet-invitations/:invitationId` and `GET /pet-invitations` for
  the signed-in email, with the pet's name, the inviter and the expiry.
- **Then in the frontend:** a descriptive invitation page and an inbox.

### 5. Current account and user name

- **Today:** there is no `/me`. The BFF reads the account id from the access token
  to mark which member is the user. The dashboard greets without a name, and
  accounts only have email and password.
- **Needed:** `GET /me` and `PATCH /me`, with a name; optionally the name at
  registration, and names or emails of pet members that people can recognise.
- **Then in the frontend:** greeting with name, an account page and no token
  reading.

### 6. Reads across pets

- **Today:** the dashboard, "Care", "Health" and the calendar ask once or several
  times per active pet (the calendar, four). This spends the rate limit and grows
  with every pet. The tiles for health records and collaborators of the design are
  left out for this reason.
- **Needed:** for example `GET /care/today`, `GET /health/vaccinations/upcoming`,
  a `GET /agenda?from&to`, and counts for the dashboard.
- **Then in the frontend:** one request per screen, the two missing tiles, and one
  history across pets that can be filtered.

### 7. Delete routines, correct activities

- **Today:** a routine can be edited but never deleted or paused, and what was
  marked as done cannot be corrected or removed.
- **Needed:** `DELETE /pets/:petId/care/routines/:routineId` or an active flag, and
  `PATCH` and `DELETE` on `…/routines/:routineId/activities/:activityId`.
- **Then in the frontend:** those actions in routines and history.

### 8. Birth information in the pet list

- **Today:** `GET /pets` omits it, so cards cannot show ages without one request per
  pet.
- **Needed:** include `birthInformation` in each item.
- **Then in the frontend:** age on every card.

### 9. Logout and session renewal

- **Today:** logging out only deletes the cookie; the token stays valid until it
  expires. There is no refresh token, so the session ends with it and there is no
  "remember me".
- **Needed:** `POST /auth/logout` that revokes, and `POST /auth/refresh`.
- **Then in the frontend:** a real logout and sessions that last.

### 10. Send invitations by email

- **Today:** the owner copies the link and sends it.
- **Needed:** the backend sends it when the invitation is created, and can resend
  it.
- **Then in the frontend:** a confirmation of the delivery and a resend action.

## Functions missing entirely

Nothing of these is shown in the interface. See also
[screens](design/screens.md#not-supported-by-the-backend).

| #   | Function                   | What the backend would need                                 |
| --- | -------------------------- | ----------------------------------------------------------- |
| 4   | Forgot and change password | Request and confirm a reset by email; change when signed in |
| 11  | Pet photos                 | Upload, storage and a photo URL in pets                     |
| 12  | Reminders                  | Scheduling over routines, doses and medications             |
| 12  | Notifications              | A list with read state, and a delivery channel              |
| 12  | Own calendar events        | Create, edit and delete events, such as appointments        |
| 13  | Google and GitHub login    | OAuth                                                       |
| 13  | Messages                   | Conversations between the people who care for a pet         |
| 13  | Global search              | Search across pets and records. "My pets" filters locally   |

## Smaller improvements

- **Demote an owner:** a collaborator can be made owner, but not the other way; the
  owner has to be removed and invited again.
- **Breed catalog:** every breed typed is stored as `CUSTOM`, because there is no
  list of known breeds to choose from.
- **Vaccine catalog:** names are free text, so a dose written differently counts as
  another vaccine and the earlier next date stays pending.
- **Longer progress:** the care summary covers at most 31 days.
- **Frequency history:** progress applies the current frequency of a routine to
  earlier days.

## Suggested order

1. Pending invitations (2), age in the list (8) and received invitations (3): small
   and visible.
2. Rate limits (1), password recovery (4) and logout (9), before publishing a demo.
3. `/me` (5), routines and activities (7) and reads across pets (6).
4. Email delivery (10), photos (11) and reminders (12), which need external
   services and may have a cost.

When one is built, remove it from here and update
[backend integration](api-integration.md) and the document of its
[module](modules/README.md).
