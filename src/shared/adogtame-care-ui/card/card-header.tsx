import type { ComponentProps, ReactElement } from 'react';

import { CardHeader as ShadcnCardHeader } from '@/shared/ui/card';

type ShadcnCardHeaderProps = ComponentProps<typeof ShadcnCardHeader>;

/** Props of `Card.Header`. Every other prop of the shadcn primitive is accepted too. */
export interface CardHeaderProps extends ShadcnCardHeaderProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCardHeaderProps['className'];
    /** Content rendered inside. */
    children?: ShadcnCardHeaderProps['children'];
}

/**
 * Top section holding the title, description and action.
 * Use it as `Card.Header`.
 */
export function CardHeader(props: CardHeaderProps): ReactElement {
    return <ShadcnCardHeader {...props} />;
}
