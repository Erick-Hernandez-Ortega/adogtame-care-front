import type { ComponentProps, ReactElement } from 'react';

import { CardContent as ShadcnCardContent } from '@/shared/ui/card';

type ShadcnCardContentProps = ComponentProps<typeof ShadcnCardContent>;

/** Props of `Card.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface CardContentProps extends ShadcnCardContentProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCardContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnCardContentProps['children'];
}

/**
 * Main body of the card.
 * Use it as `Card.Content`.
 */
export function CardContent(props: CardContentProps): ReactElement {
    return <ShadcnCardContent {...props} />;
}
