import type { ComponentProps, ReactElement } from 'react';

import { MessageScrollerContent as ShadcnMessageScrollerContent } from '@/shared/ui/message-scroller';

type ShadcnMessageScrollerContentProps = ComponentProps<typeof ShadcnMessageScrollerContent>;

/**
 * Props of `MessageScroller.Content`. Every other prop of the shadcn primitive is accepted
 * too.
 */
export interface MessageScrollerContentProps extends ShadcnMessageScrollerContentProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageScrollerContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageScrollerContentProps['children'];
}

/**
 * List of messages.
 * Use it as `MessageScroller.Content`.
 */
export function MessageScrollerContent(props: MessageScrollerContentProps): ReactElement {
    return <ShadcnMessageScrollerContent {...props} />;
}
