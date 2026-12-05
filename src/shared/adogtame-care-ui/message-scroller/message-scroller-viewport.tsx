import type { ComponentProps, ReactElement } from 'react';

import { MessageScrollerViewport as ShadcnMessageScrollerViewport } from '@/shared/ui/message-scroller';

type ShadcnMessageScrollerViewportProps = ComponentProps<typeof ShadcnMessageScrollerViewport>;

/**
 * Props of `MessageScroller.Viewport`. Every other prop of the shadcn primitive is accepted
 * too.
 */
export interface MessageScrollerViewportProps extends ShadcnMessageScrollerViewportProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageScrollerViewportProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageScrollerViewportProps['children'];
}

/**
 * Scrollable area.
 * Use it as `MessageScroller.Viewport`.
 */
export function MessageScrollerViewport(props: MessageScrollerViewportProps): ReactElement {
    return <ShadcnMessageScrollerViewport {...props} />;
}
