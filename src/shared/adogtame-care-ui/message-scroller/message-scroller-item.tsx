import type { ComponentProps, ReactElement } from 'react';

import { MessageScrollerItem as ShadcnMessageScrollerItem } from '@/shared/ui/message-scroller';

type ShadcnMessageScrollerItemProps = ComponentProps<typeof ShadcnMessageScrollerItem>;

/** Props of `MessageScroller.Item`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageScrollerItemProps extends ShadcnMessageScrollerItemProps {
    /**
     * Marks the item as an anchor for scrolling.
     * @default false
     */
    scrollAnchor?: ShadcnMessageScrollerItemProps['scrollAnchor'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageScrollerItemProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageScrollerItemProps['children'];
}

/**
 * One entry of the list.
 * Use it as `MessageScroller.Item`.
 */
export function MessageScrollerItem(props: MessageScrollerItemProps): ReactElement {
    return <ShadcnMessageScrollerItem {...props} />;
}
