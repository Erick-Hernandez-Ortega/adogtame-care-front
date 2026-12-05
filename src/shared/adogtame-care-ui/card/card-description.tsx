import type { ComponentProps, ReactElement } from 'react';

import { CardDescription as ShadcnCardDescription } from '@/shared/ui/card';

type ShadcnCardDescriptionProps = ComponentProps<typeof ShadcnCardDescription>;

/** Props of `Card.Description`. Every other prop of the shadcn primitive is accepted too. */
export interface CardDescriptionProps extends ShadcnCardDescriptionProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnCardDescriptionProps['className'];
    /** Content rendered inside. */
    children?: ShadcnCardDescriptionProps['children'];
}

/**
 * Supporting text under the title.
 * Use it as `Card.Description`.
 */
export function CardDescription(props: CardDescriptionProps): ReactElement {
    return <ShadcnCardDescription {...props} />;
}
