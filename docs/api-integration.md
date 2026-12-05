# Backend integration

Source of truth: the [backend repository](https://github.com/Erick-Hernandez-Ortega/adogtame-care-backend)
and its OpenAPI document. This page records only what the frontend needs to keep
in mind; verify contracts against OpenAPI before implementing.

- Swagger UI: `http://localhost:3000/docs`
- OpenAPI JSON: `http://localhost:3000/docs-json`

The backend owns domain rules, authentication, authorization, validation,
persistence and business operations. Client-side validation is for user feedback
only; it is not a security boundary.

## Conventions

| Topic          | Behavior                                                                          |
| -------------- | --------------------------------------------------------------------------------- |
| Authentication | `POST /auth/login` returns `accessToken`, a Bearer JWT (1 hour by default).       |
| Errors         | JSON with `code` and `message`.                                                   |
| Pagination     | `limit` (1-100, default 20) and opaque `cursor`; returns `{ items, nextCursor }`. |
| Passwords      | Registration requires 12 to 128 characters.                                       |
| Rate limiting  | `429` with `Retry-After`.                                                         |

## Endpoints

| Area        | Routes                                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------------------- |
| Identity    | `POST /accounts`, `POST /auth/login`                                                                                  |
| Pets        | `/pets`, `/pets/:petId`, `.../archive`, `.../restore`, `.../leave`                                                    |
| Members     | `/pets/:petId/members`, `.../members/:membershipId`, `.../promote`                                                    |
| Invitations | `POST /pets/:petId/invitations`, `POST /pet-invitations/:invitationId/{accept,reject,cancel}`                         |
| Health      | `/pets/:petId/health/{weight-records,vaccination-records,allergies,medical-conditions,medications,veterinary-visits}` |
| Care        | `/pets/:petId/care/{routines,activities,summary}`, `.../routines/:routineId/activities`                               |
| Operations  | `GET /health`, `GET /health/live`, `GET /health/ready`                                                                |

## Access rules that affect the UI

- Roles are per pet: `OWNER` and `COLLABORATOR`.
- Profile changes, invitations, member removal and promotion require an owner.
- Owners and collaborators can read and write health and care data.
- Archived pets are read-only; restoring one is the exception.
- A pet always keeps at least one active owner.
- A missing pet and a pet without access both return `404 PET_NOT_FOUND`.

## Known limitations

As reviewed on 2026-12-05. Do not work around these by inventing behavior. What
the backend would need to remove them is in [backend gaps](backend-gaps.md).

| Limitation                                | Impact on the frontend                                  |
| ----------------------------------------- | ------------------------------------------------------- |
| No CORS configuration                     | All calls go through the BFF.                           |
| No refresh token or logout endpoint       | Sessions end with the token; logout clears the cookie.  |
| No current account (`/me`) endpoint       | There is no account profile to display.                 |
| `GET /pets` omits birth information       | Lists cannot show ages.                                 |
| No endpoint to list invitations           | No inbox or pending list: invitations travel as a link. |
| No invitation email delivery yet          | Invitees are not notified by the system.                |
| Routines and activities cannot be deleted | There is no delete action; activities cannot be edited. |
| No views across pets                      | Sections across pets ask once or more per active pet.   |
| Rate limits are per source IP             | See below.                                              |

### Rate limits behind the BFF

The backend sees every request as coming from the frontend server. With the
default limits, all users share 100 requests per minute, and 10 per minute on each
authentication endpoint. Before production, the backend needs a trusted proxy
configuration that forwards the client address, or adjusted limits.

## Integration rules

- Only the `api` layer of a feature talks to the backend, from the server.
- Parse responses with Zod before using them.
- Map error codes to translated messages.
- Follow `nextCursor` to load more; never assume a list is complete.
- The backend URL is the server-only `API_URL` variable declared in `.env.schema`.

## Calling the backend

Files ending in `.server.ts` never reach the browser. Inside a server function:

```ts
const client: ApiClient = createServerApiClient();
const pet: Pet = await client.request({
    path: `/pets/${encodeURIComponent(petId)}`,
    schema: petSchema,
});
```

| Piece                                           | Responsibility                                    |
| ----------------------------------------------- | ------------------------------------------------- |
| `shared/api/api-client.ts`                      | Framework free client: token, timeout, parsing    |
| `shared/api/create-server-api-client.server.ts` | Client bound to `API_URL` and the current session |
| `shared/api/api-error.ts`                       | The only error the client throws                  |
| `shared/api/get-error-message.ts`               | Translated message for cross cutting codes        |
| `shared/session`                                | Session cookie                                    |

- Requests time out after 10 seconds.
- Besides backend codes, the client produces `NETWORK_ERROR`, `INVALID_RESPONSE`
  and `UNEXPECTED_ERROR`.
- Catch `ApiError` inside server functions and return the `code` as data, so the
  browser does not depend on how errors are serialized.
- Each feature translates the codes of its own endpoints.
- Pages reuse recent answers instead of asking again. See
  [caching](architecture.md#caching).
