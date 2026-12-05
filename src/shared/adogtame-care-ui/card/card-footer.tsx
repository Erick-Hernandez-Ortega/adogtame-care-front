import type { ComponentProps, ReactElement } from 'react';

import { CardFooter as ShadcnCardFooter } from '@/shared/ui/card';

type ShadcnCardFooterProps = ComponentProps<typeof ShadcnCardFooter>;

/** Props of `Card.Footer`. Every other prop of the shadcn primitive is accepted too. */
export interface CardFooterProps extends ShadcnCardFooterProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCardFooterProps['className'];
    /** Content rendered inside. */
    children?: ShadcnCardFooterProps['children'];
}

/**
 * Bottom section separated by a border.
 * Use it as `Card.Footer`.
 */
export function CardFooter(props: CardFooterProps): ReactElement {
    return <ShadcnCardFooter {...props} />;
}
