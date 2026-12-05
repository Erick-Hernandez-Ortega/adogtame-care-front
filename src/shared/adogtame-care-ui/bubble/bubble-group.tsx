import type { ComponentProps, ReactElement } from 'react';

import { BubbleGroup as ShadcnBubbleGroup } from '@/shared/ui/bubble';

type ShadcnBubbleGroupProps = ComponentProps<typeof ShadcnBubbleGroup>;

/** Props of `Bubble.Group`. Every other prop of the shadcn primitive is accepted too. */
export interface BubbleGroupProps extends ShadcnBubbleGroupProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnBubbleGroupProps['className'];
    /** Content rendered inside. */
    children?: ShadcnBubbleGroupProps['children'];
}

/**
 * Stacks consecutive bubbles.
 * Use it as `Bubble.Group`.
 */
export function BubbleGroup(props: BubbleGroupProps): ReactElement {
    return <ShadcnBubbleGroup {...props} />;
}
