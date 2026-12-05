# Design system

## Principles

- Clean and minimal.
- Soft cards: rounded corners, subtle border and violet tinted shadow.
- Real pet photographs.
- Clear feedback for success, error and loading.
- Responsive, mobile first.
- Light theme only. The `.dark` variant stays unused.

## Color

Tokens live in `src/shared/styles/globals.css`. Use the Tailwind utility, never a
hex value in a component.

| Token (utility)        | Value     | Use                                              |
| ---------------------- | --------- | ------------------------------------------------ |
| `background`           | `#F8FAFC` | Page background                                  |
| `card`                 | `#FFFFFF` | Surfaces                                         |
| `foreground`           | `#1F2937` | Primary text                                     |
| `muted-foreground`     | `#5B6170` | Secondary text                                   |
| `primary`              | `#7C3AED` | Filled buttons, links, highlighted words         |
| `brand`                | `#8B5CF6` | Board primary: decoration, focus ring, charts    |
| `brand-light`          | `#C4B5FD` | Decorative shapes and paws                       |
| `brand-soft`           | `#F3F0FF` | Tinted surfaces                                  |
| `secondary` / `accent` | `#EDE9FE` | Hover and selected backgrounds                   |
| `highlight`            | `#F59E0B` | Warm accent for icons: health, warnings          |
| `success`              | `#10B981` | Success, routines, security                      |
| `info`                 | `#3B82F6` | Information, collaboration                       |
| `destructive`          | `#DC2626` | Errors and destructive actions                   |
| `sidebar`              | `#3B3371` | Dark indigo navigation of the authenticated area |
| `border` / `input`     | `#E5E7EB` | Borders                                          |

`highlight`, `success` and `info` have a `-soft` variant for backgrounds.

Note the naming: shadcn uses `accent` for hover surfaces, so the board's orange
accent is `highlight`.

### Deviations from the boards

| Board     | Used      | Reason                                              |
| --------- | --------- | --------------------------------------------------- |
| `#8B5CF6` | `#7C3AED` | White text on the board value is 4.2:1, below AA.   |
| `#6B7280` | `#5B6170` | The board value is 4.1:1 on tinted violet surfaces. |

## Typography

| Family            | Utility        | Use             |
| ----------------- | -------------- | --------------- |
| Plus Jakarta Sans | `font-heading` | Titles, buttons |
| Inter             | `font-sans`    | Text and UI     |

Both are self hosted through `@fontsource-variable`. `h1` to `h3` get
`font-heading` by default.

| Style | Size / weight | Classes                  |
| ----- | ------------- | ------------------------ |
| H1    | 32 / 700      | `text-[2rem] font-bold`  |
| H2    | 24 / 600      | `text-2xl font-semibold` |
| H3    | 20 / 600      | `text-xl font-semibold`  |
| Body  | 16 / 400      | `text-base`              |
| Small | 14 / 400      | `text-sm`                |

The landing hero grows its H1 to 48px from the `sm` breakpoint. Card titles inside
grids use 16px.

## Shape and elevation

- `--radius` is 12px. Buttons and inputs use `rounded-xl`, cards `rounded-2xl`.
- `shadow-soft` is the only elevation for cards and primary buttons.
- Minimum control height is 44px (`h-11`); `sm` buttons are 36px.

## Components

Style changes live in the wrappers (see [UI components](../ui-components.md)).

| Design element    | Implementation                                             |
| ----------------- | ---------------------------------------------------------- |
| Primary button    | `Button`, optional trailing `ArrowRight`                   |
| Secondary button  | `Button variant="outline"`                                 |
| Disabled button   | `Button disabled`                                          |
| Link as button    | `<a className={buttonVariants(...)}>`                      |
| Card              | `Card`                                                     |
| Short choices     | `ChoiceGroup`                                              |
| Dates             | `DateField`                                                |
| Text field        | `Input`, or `InputGroup` for icons and the password toggle |
| Remember / checks | `Checkbox`                                                 |
| Feedback          | `Toaster` for toasts, `Skeleton` and `Loader` for loading  |
| Logo              | `Logo`, or `PawMark` alone                                 |
| Icons             | `lucide-react`, outline style                              |

Not built yet, to be added when a screen needs them (new shadcn primitives need a
wrapper): select, toggle, tabs, badge or chip, avatar, sidebar.

## Patterns

- **Page background**: violet tint fading into `background`.
- **Section**: `mx-auto max-w-6xl px-6`, centered H2 with a one line description.
- **Feature tile**: icon in a circle, short title, one sentence. White by default,
  tinted by tone (`brand`, `highlight`, `success`, `info`) in overview grids.
- **Highlighted words**: wrap them in `text-primary`; keep each fragment as its own
  message so translations can reorder the sentence parts.
- **Decoration**: paws, hearts and waves are `aria-hidden` and never carry meaning.
- **Responsive**: one column on phones, two from `sm`, four from `lg`. The header
  collapses into a menu below `lg`. On phones the hero photo comes first and the
  actions take the full width.

## Voice

Warm, short and direct, addressing the owner informally ("tú"). Every string is a
message in English and Spanish.

## Accessibility

- Text and controls meet WCAG AA contrast.
- `brand`, `brand-light`, `highlight`, `success` and `info` are not text colors on
  light backgrounds. Pair them with `foreground` text or use them for decoration
  and icons that have a visible label.
- Never rely on color alone: pair it with an icon or text.
- One `h1` per page, labelled navigation, visible focus, descriptive `alt` text.
- Smooth scrolling only when the user has not asked for reduced motion.
