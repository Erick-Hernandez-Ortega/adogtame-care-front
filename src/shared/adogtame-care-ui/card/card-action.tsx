import type { ComponentProps, ReactElement } from 'react';

import { CardAction as ShadcnCardAction } from '@/shared/ui/card';

type ShadcnCardActionProps = ComponentProps<typeof ShadcnCardAction>;

/** Props of `Card.Action`. Every other prop of the shadcn primitive is accepted too. */
export interface CardActionProps extends ShadcnCardActionProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCardActionProps['className'];
    /** Content rendered inside. */
    children?: ShadcnCardActionProps['children'];
}

/**
 * Control placed at the top right of the header.
 * Use it as `Card.Action`.
 */
export function CardAction(props: CardActionProps): ReactElement {
    return <ShadcnCardAction {...props} />;
}
