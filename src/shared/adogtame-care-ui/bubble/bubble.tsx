import type { ComponentProps, ReactElement } from 'react';

import { Bubble as ShadcnBubble } from '@/shared/ui/bubble';
import { BubbleContent } from './bubble-content';
import { BubbleGroup } from './bubble-group';
import { BubbleReactions } from './bubble-reactions';

type ShadcnBubbleProps = ComponentProps<typeof ShadcnBubble>;

/** Props of `Bubble`. Every other prop of the shadcn primitive is accepted too. */
export interface BubbleProps extends ShadcnBubbleProps {
    /**
     * Color style: `default`, `secondary`, `muted`, `tinted`, `outline`, `ghost` or
     * `destructive`.
     * @default 'default'
     */
    variant?: ShadcnBubbleProps['variant'];
    /**
     * Side of the conversation: `start` or `end`.
     * @default 'start'
     */
    align?: ShadcnBubbleProps['align'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnBubbleProps['className'];
    /** Content rendered inside. */
    children?: ShadcnBubbleProps['children'];
}

interface BubbleParts {
    Group: typeof BubbleGroup;
    Content: typeof BubbleContent;
    Reactions: typeof BubbleReactions;
}

function BubbleRoot(props: BubbleProps): ReactElement {
    return <ShadcnBubble {...props} />;
}

/**
 * Chat style message bubble.
 *
 * Parts: `Bubble.Group`, `Bubble.Content`, `Bubble.Reactions`.
 *
 * @example
 * <Bubble align="end">
 *     <Bubble.Content>{text}</Bubble.Content>
 * </Bubble>
 */
export const Bubble: typeof BubbleRoot & BubbleParts = Object.assign(BubbleRoot, {
    Group: BubbleGroup,
    Content: BubbleContent,
    Reactions: BubbleReactions,
});
