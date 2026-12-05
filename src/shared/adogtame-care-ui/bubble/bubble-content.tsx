import type { ComponentProps, ReactElement } from 'react';

import { BubbleContent as ShadcnBubbleContent } from '@/shared/ui/bubble';

type ShadcnBubbleContentProps = ComponentProps<typeof ShadcnBubbleContent>;

/** Props of `Bubble.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface BubbleContentProps extends ShadcnBubbleContentProps {
    /** Replaces the rendered element or composes it with another component. */
    render?: ShadcnBubbleContentProps['render'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnBubbleContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnBubbleContentProps['children'];
}

/**
 * Body of the bubble.
 * Use it as `Bubble.Content`.
 */
export function BubbleContent(props: BubbleContentProps): ReactElement {
    return <ShadcnBubbleContent {...props} />;
}
