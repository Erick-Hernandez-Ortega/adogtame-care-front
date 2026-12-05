import type { ComponentProps, ReactElement } from 'react';

import { BubbleReactions as ShadcnBubbleReactions } from '@/shared/ui/bubble';

type ShadcnBubbleReactionsProps = ComponentProps<typeof ShadcnBubbleReactions>;

/** Props of `Bubble.Reactions`. Every other prop of the shadcn primitive is accepted too. */
export interface BubbleReactionsProps extends ShadcnBubbleReactionsProps {
    /**
     * Edge where they sit: `top` or `bottom`.
     * @default 'bottom'
     */
    side?: ShadcnBubbleReactionsProps['side'];
    /**
     * Horizontal position: `start` or `end`.
     * @default 'end'
     */
    align?: ShadcnBubbleReactionsProps['align'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnBubbleReactionsProps['className'];
    /** Content rendered inside. */
    children?: ShadcnBubbleReactionsProps['children'];
}

/**
 * Reactions overlapping the bubble edge.
 * Use it as `Bubble.Reactions`.
 */
export function BubbleReactions(props: BubbleReactionsProps): ReactElement {
    return <ShadcnBubbleReactions {...props} />;
}
