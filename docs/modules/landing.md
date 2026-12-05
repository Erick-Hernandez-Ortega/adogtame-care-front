# Landing

## Purpose

Public home page that explains the product and leads to registration. It is
presentation only and not one of the backend functional areas.

## User flows

- Read the value proposition and the capabilities.
- "Get started" and "Sign up" lead to registration; "Log in" to login. Both routes
  arrive with `identity` and show the not found page until then.
- "Learn more" and "Features" scroll to the highlights.

## Routes

`/`, server rendered.

## Backend endpoints

None.

## Structure

```text
src/features/landing/components/   # LandingPage, its sections and FeatureTile
src/app/layouts/public-*.tsx       # Public layout, header, footer and navigation
```

## Decisions and limitations

- Header and footer belong to `app/layouts`, because login and registration will
  share the public frame and the language switcher.
- Links are plain anchors while their target routes do not exist; switch them to
  the router `Link` with `identity`.
- The hero uses a free licensed photo, not the cut out image of the board. See
  [image credits](../design/README.md#image-credits).
- Boards show pricing, FAQ and other elements without support; see
  [screens](../design/screens.md#not-supported-by-the-backend).

## Testing

`landing-page.test.tsx` covers the main heading, the action targets and the photo
description.
