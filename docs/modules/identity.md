# Identity

## Purpose

Access to an account. Registration, login and logout exist; protected areas arrive
with the first private page.

## User flows

- Register with email and password. The app then logs in, because the backend does
  not, and lands on the home page. If that login fails, the account exists and the
  user is asked to log in.
- The password rule is checked live while typing.
- Log in with email and password, then land on the home page.
- Empty or malformed fields are explained before calling the server; the first
  invalid one gets the focus.
- Wrong credentials, a repeated email, rate limiting and connection failures are
  announced above the submit button.
- Opening `/login` or `/register` with a session redirects home.
- With a session, the public header offers "Log out" instead of "Log in" and
  "Sign up".

## Routes

| Route       | Notes                                    |
| ----------- | ---------------------------------------- |
| `/login`    | Server rendered, `noindex`, `AuthLayout` |
| `/register` | Server rendered, `noindex`, `AuthLayout` |

## Backend endpoints

| Endpoint           | Body                  | Response            |
| ------------------ | --------------------- | ------------------- |
| `POST /accounts`   | `{ email, password }` | `201 { id, email }` |
| `POST /auth/login` | `{ email, password }` | `{ accessToken }`   |

| Code                       | Status | Shown as                          |
| -------------------------- | ------ | --------------------------------- |
| `EMAIL_ALREADY_REGISTERED` | 409    | That email already has an account |
| `INVALID_CREDENTIALS`      | 401    | Incorrect email or password       |
| `INVALID_EMAIL`            | 422    | Enter a valid email               |
| `INVALID_PASSWORD`         | 422    | The password rule                 |
| `INVALID_REQUEST`          | 400    | Shared message                    |
| `RATE_LIMIT_EXCEEDED`      | 429    | Shared message                    |

Passwords have 12 to 128 characters, counted as code points like the backend does.
The rule applies to registration only.

The backend limits each authentication endpoint to 10 requests per minute per
address, and login also per account. See
[rate limits behind the BFF](../api-integration.md#rate-limits-behind-the-bff).

## Structure

```text
src/features/identity/
├── model/       # Credential bounds, password policy, validation, error messages
├── api/         # performLogin, performRegistration and the server functions
├── hooks/       # useCredentialsForm and the login, registration and logout hooks
└── components/  # Pages, forms, fields, AuthCard, LogOutButton
```

`app/routes` renders the pages behind `app/guards/redirect-when-authenticated`;
`app/layouts` composes the header actions.

## Decisions and limitations

- Server functions return failures as data (`{ isSuccessful, errorCode }`).
- Logout only deletes the session cookie: the backend has no logout endpoint.
- `getSession` only checks that the cookie exists, to decide what to show. The
  backend remains the security boundary.
- The submit button stays disabled until hydration, and the form uses `POST`, so
  credentials can never end up in the URL. Login requires JavaScript.
- No "remember me", password recovery or social login; see
  [screens](../design/screens.md#not-supported-by-the-backend).
- Registration asks only for email and password: the backend stores nothing else.
- Login and registration go to the home page until there is a dashboard.

## Testing

Validation, password policy and error messages, `performLogin` and
`performRegistration` with a fake backend, and both forms with the server functions
mocked. To try them against a real backend, start it as its README explains.
