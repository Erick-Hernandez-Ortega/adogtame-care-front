# Identity

## Purpose

Access to an account. Login and logout exist; registration and protected areas are
pending.

## User flows

- Log in with email and password, then land on the home page.
- Empty or malformed fields are explained before calling the server; the first
  invalid one gets the focus.
- Wrong credentials, rate limiting and connection failures are announced above the
  submit button.
- Opening `/login` with a session redirects home.
- With a session, the public header offers "Log out" instead of "Log in" and
  "Sign up".

## Routes

| Route    | Notes                                    |
| -------- | ---------------------------------------- |
| `/login` | Server rendered, `noindex`, `AuthLayout` |

## Backend endpoints

`POST /auth/login` with `{ email, password }` returns `{ accessToken }`.

| Code                  | Status | Shown as                    |
| --------------------- | ------ | --------------------------- |
| `INVALID_CREDENTIALS` | 401    | Incorrect email or password |
| `INVALID_EMAIL`       | 422    | Enter a valid email         |
| `INVALID_REQUEST`     | 400    | Shared message              |
| `RATE_LIMIT_EXCEEDED` | 429    | Shared message              |

The backend limits login to 10 attempts per minute per address and per account.
See [rate limits behind the BFF](../api-integration.md#rate-limits-behind-the-bff).

## Structure

```text
src/features/identity/
├── model/       # Credential bounds, field validation, error messages
├── api/         # performLogin (framework free) and the server functions
├── hooks/       # useLoginForm, useLogOut
└── components/  # LoginPage, AuthCard, LoginForm, fields, LogOutButton
```

`app/routes/login.tsx` guards and renders the page; `app/layouts` composes the
header actions.

## Decisions and limitations

- Server functions return failures as data (`{ isSuccessful, errorCode }`).
- Logout only deletes the session cookie: the backend has no logout endpoint.
- `getSession` only checks that the cookie exists, to decide what to show. The
  backend remains the security boundary.
- The submit button stays disabled until hydration, and the form uses `POST`, so
  credentials can never end up in the URL. Login requires JavaScript.
- No "remember me", password recovery or social login; see
  [screens](../design/screens.md#not-supported-by-the-backend).
- Login goes to the home page until there is a dashboard.

## Testing

Field validation and error messages, `performLogin` with a fake backend, and the
form behavior with the server function mocked. To try it against a real backend,
start it as its README explains and create an account with `POST /accounts`.
