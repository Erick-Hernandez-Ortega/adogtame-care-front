# Landing

## Purpose

Public home page that explains the product and leads to registration. It is
presentation only and not one of the backend functional areas.

## User flows

- Read the value proposition and the capabilities.
- "Log in" leads to [login](identity.md). "Get started" and "Sign up" lead to
  registration, which shows the not found page until it is built.
- With a session, the header offers "Log out" instead.
- "Learn more" and "Features" scroll to the highlights.

## Routes

`/`, server rendered. Its metadata and structured data come from
`model/build-landing-head.ts`; see [SEO](../architecture.md#seo).

## Backend endpoints

None.

## Structure

```text
src/features/landing/components/   # LandingPage, its sections and FeatureTile
src/features/landing/model/        # Page metadata
src/app/layouts/public-*.tsx       # Public layout, header, footer and navigation
```

## Decisions and limitations

- Header and footer belong to `app/layouts`, which composes them with `identity`
  actions.
- Links to routes that do not exist yet are plain anchors; the rest use the
  router `Link`.
- The hero uses a free licensed photo, not the cut out image of the board. See
  [image credits](../design/README.md#image-credits).
- Boards show pricing, FAQ and other elements without support; see
  [screens](../design/screens.md#not-supported-by-the-backend).

## Testing

`landing-page.test.tsx` covers the main heading, the action targets and the photo
description. `build-landing-head.test.ts` covers the localized metadata, the
absolute URLs and the structured data.
