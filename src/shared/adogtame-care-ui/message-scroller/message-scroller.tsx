import type { ComponentProps, ReactElement } from 'react';

import { MessageScroller as ShadcnMessageScroller } from '@/shared/ui/message-scroller';
import { MessageScrollerButton } from './message-scroller-button';
import { MessageScrollerContent } from './message-scroller-content';
import { MessageScrollerItem } from './message-scroller-item';
import { MessageScrollerProvider } from './message-scroller-provider';
import { MessageScrollerViewport } from './message-scroller-viewport';

type ShadcnMessageScrollerProps = ComponentProps<typeof ShadcnMessageScroller>;

/** Props of `MessageScroller`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageScrollerProps extends ShadcnMessageScrollerProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageScrollerProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageScrollerProps['children'];
}

interface MessageScrollerParts {
    Provider: typeof MessageScrollerProvider;
    Viewport: typeof MessageScrollerViewport;
    Content: typeof MessageScrollerContent;
    Item: typeof MessageScrollerItem;
    Button: typeof MessageScrollerButton;
}

function MessageScrollerRoot(props: MessageScrollerProps): ReactElement {
    return <ShadcnMessageScroller {...props} />;
}

/**
 * Scroll container for conversations. Must be inside `MessageScroller.Provider`.
 *
 * Parts: `MessageScroller.Provider`, `MessageScroller.Viewport`, `MessageScroller.Content`,
 * `MessageScroller.Item`, `MessageScroller.Button`.
 *
 * @example
 * <MessageScroller.Provider>
 *     <MessageScroller>
 *         <MessageScroller.Viewport>
 *             <MessageScroller.Content>{items}</MessageScroller.Content>
 *         </MessageScroller.Viewport>
 *         <MessageScroller.Button />
 *     </MessageScroller>
 * </MessageScroller.Provider>
 */
export const MessageScroller: typeof MessageScrollerRoot & MessageScrollerParts = Object.assign(
    MessageScrollerRoot,
    {
        Provider: MessageScrollerProvider,
        Viewport: MessageScrollerViewport,
        Content: MessageScrollerContent,
        Item: MessageScrollerItem,
        Button: MessageScrollerButton,
    },
);
