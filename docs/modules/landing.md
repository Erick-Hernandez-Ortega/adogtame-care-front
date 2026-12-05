# Landing

## Purpose

Public home page that explains the product and leads to registration. It is
presentation only and not one of the backend functional areas.

## User flows

- Read the value proposition and the capabilities.
- "Get started" and "Sign up" lead to registration and "Log in" to login; see
  [identity](identity.md).
- With a session, the header offers "Log out" and "Dashboard" instead.
- "Learn more" and "Features" scroll to the highlights.

## Routes

`/`, server rendered. Its metadata and structured data come from
`seo/build-landing-head.ts`; see [SEO](../architecture.md#seo).

## Backend endpoints

None.

## Structure

```text
src/features/landing/components/   # LandingPage, its sections and FeatureTile
src/features/landing/seo/          # Page metadata
src/features/landing/types/        # Feature tile and metadata input shapes
src/app/layouts/public-*.tsx       # Public layout, header, footer and navigation
```

## Decisions and limitations

- Header and footer belong to `app/layouts`, which composes them with `identity`
  actions.
- Links between routes use the router `Link`; section links are plain anchors.
- The hero uses a free licensed photo, not the cut out image of the board. See
  [image credits](../design/README.md#image-credits).
- Boards show pricing, FAQ and other elements without support; see
  [screens](../design/screens.md#not-supported-by-the-backend).

## Testing

`landing-page.test.tsx` covers the main heading, the action targets and the photo
description. `build-landing-head.test.ts` covers the localized metadata, the
absolute URLs and the structured data.
