import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { CardTitle as ShadcnCardTitle } from '@/shared/ui/card';

type ShadcnCardTitleProps = ComponentProps<typeof ShadcnCardTitle>;

/** Props of `Card.Title`. Every other prop of the shadcn primitive is accepted too. */
export interface CardTitleProps extends ShadcnCardTitleProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCardTitleProps['className'];
    /** Content rendered inside. */
    children?: ShadcnCardTitleProps['children'];
}

/**
 * Heading of the card. Renders a `div`: add a heading element when needed.
 * Use it as `Card.Title`.
 */
export function CardTitle({ className, ...props }: CardTitleProps): ReactElement {
    return (
        <ShadcnCardTitle
            className={cn('font-heading text-base font-semibold', className)}
            {...props}
        />
    );
}
