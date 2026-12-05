import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { Card as ShadcnCard } from '@/shared/ui/card';
import { CardAction } from './card-action';
import { CardContent } from './card-content';
import { CardDescription } from './card-description';
import { CardFooter } from './card-footer';
import { CardHeader } from './card-header';
import { CardTitle } from './card-title';

type ShadcnCardProps = ComponentProps<typeof ShadcnCard>;

/** Props of `Card`. Every other prop of the shadcn primitive is accepted too. */
export interface CardProps extends ShadcnCardProps {
    /**
     * Spacing density: `default` or `sm`.
     * @default 'default'
     */
    size?: ShadcnCardProps['size'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCardProps['className'];
    /** Content rendered inside. */
    children?: ShadcnCardProps['children'];
}

interface CardParts {
    Header: typeof CardHeader;
    Title: typeof CardTitle;
    Description: typeof CardDescription;
    Action: typeof CardAction;
    Content: typeof CardContent;
    Footer: typeof CardFooter;
}

function CardRoot({ className, ...props }: CardProps): ReactElement {
    return (
        <ShadcnCard
            className={cn('shadow-soft ring-foreground/5 rounded-2xl text-sm', className)}
            {...props}
        />
    );
}

/**
 * Surface that groups related content.
 *
 * Parts: `Card.Header`, `Card.Title`, `Card.Description`, `Card.Action`, `Card.Content`,
 * `Card.Footer`.
 *
 * @example
 * <Card size="sm">
 *     <Card.Header>
 *         <Card.Title>{pet.name}</Card.Title>
 *     </Card.Header>
 *     <Card.Content>{details}</Card.Content>
 * </Card>
 */
export const Card: typeof CardRoot & CardParts = Object.assign(CardRoot, {
    Header: CardHeader,
    Title: CardTitle,
    Description: CardDescription,
    Action: CardAction,
    Content: CardContent,
    Footer: CardFooter,
});
