# UI components

The UI has two layers.

| Directory                     | What it is                         | Who edits it        |
| ----------------------------- | ---------------------------------- | ------------------- |
| `src/shared/ui`               | shadcn/ui primitives, as generated | Only the shadcn CLI |
| `src/shared/adogtame-care-ui` | Adogtame Care wrappers over them   | Us                  |

## Rules

- **Never edit `src/shared/ui` or `src/shared/lib/utils.ts` by hand.** No style
  changes, refactors, renames or formatting. This keeps updates trivial.
- `app` and `features` import only from `adogtame-care-ui`. Biome rejects imports
  of `@/shared/ui/*` outside the wrappers.
- Style changes, default props, translations and behavior go in the wrapper.
- One directory per component, one file per part, and a root file that assembles
  the compound component.
- Wrappers follow every [coding standard](coding-standards.md) and document their
  props with JSDoc.
- Design tokens (colors, fonts, radius) are not component changes: they live in
  `src/shared/styles/globals.css`. See the
  [design system](design/design-system.md).
- shadcn primitives of this style have square corners; the wrappers apply the
  brand radius, sizes and fonts.

## Usage

Components with parts are compound: import the root and use its members.

```tsx
import { Card } from '@/shared/adogtame-care-ui/card/card';

<Card size="sm">
    <Card.Header>
        <Card.Title>{pet.name}</Card.Title>
    </Card.Header>
    <Card.Content>{details}</Card.Content>
</Card>;
```

## Catalog

Paths are relative to `src/shared/adogtame-care-ui`. Hover a component or prop in
the editor to read its documentation.

| Component         | Import path                         | Parts                                                                                                                               |
| ----------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `Attachment`      | `attachment/attachment`             | Group, Media, Content, Title, Description, Actions, Action, Trigger                                                                 |
| `Bubble`          | `bubble/bubble`                     | Group, Content, Reactions                                                                                                           |
| `Button`          | `button/button`                     |                                                                                                                                     |
| `Calendar`        | `calendar/calendar`                 |                                                                                                                                     |
| `Card`            | `card/card`                         | Header, Title, Description, Action, Content, Footer                                                                                 |
| `Checkbox`        | `checkbox/checkbox`                 |                                                                                                                                     |
| `ConfirmButton`   | `confirm-button/confirm-button`     | Own component: asks before acting                                                                                                   |
| `DateField`       | `date-field/date-field`             | Own component: date picker in a form                                                                                                |
| `DetailList`      | `detail-list/detail-list`           | Own component                                                                                                                       |
| `ChoiceGroup`     | `choice-group/choice-group`         | Own component, native radios or checkboxes                                                                                          |
| `DropdownMenu`    | `dropdown-menu/dropdown-menu`       | Trigger, Portal, Content, Group, Label, Item, CheckboxItem, RadioGroup, RadioItem, Separator, Shortcut, Sub, SubTrigger, SubContent |
| `Empty`           | `empty/empty`                       | Header, Media, Title, Description, Content                                                                                          |
| `FieldError`      | `field-error/field-error`           | Own component                                                                                                                       |
| `FormError`       | `form-error/form-error`             | Own component                                                                                                                       |
| `Input`           | `input/input`                       |                                                                                                                                     |
| `InputGroup`      | `input-group/input-group`           | Addon, Button, Text, Input, Textarea                                                                                                |
| `Label`           | `label/label`                       |                                                                                                                                     |
| `LoadError`       | `load-error/load-error`             | Own component                                                                                                                       |
| `Loader`          | `loader/loader`                     | Own component, not based on shadcn                                                                                                  |
| `Logo`            | `logo/logo`                         | Own component; `logo/paw-mark` alone                                                                                                |
| `Marker`          | `marker/marker`                     | Icon, Content                                                                                                                       |
| `Message`         | `message/message`                   | Group, Avatar, Content, Header, Footer                                                                                              |
| `MessageScroller` | `message-scroller/message-scroller` | Provider, Viewport, Content, Item, Button                                                                                           |
| `Popover`         | `popover/popover`                   | Trigger, Content                                                                                                                    |
| `Skeleton`        | `skeleton/skeleton`                 |                                                                                                                                     |
| `StatTile`        | `stat-tile/stat-tile`               | Own component: a summary number                                                                                                     |
| `Textarea`        | `textarea/textarea`                 |                                                                                                                                     |
| `TextareaField`   | `textarea-field/textarea-field`     | Own component: label, area and error                                                                                                |
| `TextField`       | `text-field/text-field`             | Own component: label, input and error                                                                                               |
| `Toaster`         | `toaster/toaster`                   |                                                                                                                                     |
| `Tooltip`         | `tooltip/tooltip`                   | Provider, Trigger, Content                                                                                                          |
| `Wave`            | `wave/wave`                         | Own component, decorative                                                                                                           |

Non-component helpers: `button/button-variants`, `marker/marker-variants`,
`message-scroller/use-message-scroller`,
`message-scroller/use-message-scroller-scrollable` and
`message-scroller/use-message-scroller-visibility`.

## Writing a wrapper

```tsx
import type { ComponentProps, ReactElement } from 'react';

import { Card as ShadcnCard } from '@/shared/ui/card';

type ShadcnCardProps = ComponentProps<typeof ShadcnCard>;

/** Props of `Card`. Every other prop of the shadcn primitive is accepted too. */
export interface CardProps extends ShadcnCardProps {
    /**
     * Spacing density: `default` or `sm`.
     * @default 'default'
     */
    size?: ShadcnCardProps['size'];
}

/** Surface that groups related content. */
function CardRoot(props: CardProps): ReactElement {
    return <ShadcnCard {...props} />;
}
```

To change styles, merge classes with `cn` from `@/shared/lib/utils` and keep the
caller's `className` last. When adding or changing a prop, update its JSDoc and
this catalog.

## Updating or adding primitives

```bash
bunx shadcn@latest add card --dry-run      # preview
bunx shadcn@latest add card --overwrite    # update
bunx shadcn@latest add dialog              # add a new one
bun run check-types
```

Review the diff afterwards: the CLI may add dependencies (which need approval) or
change `globals.css`. A new primitive needs its wrapper before it can be used.
`check-types` reveals wrappers broken by an update.

Biome ignores the primitives, so their formatting differs from the rest of the
code on purpose.
