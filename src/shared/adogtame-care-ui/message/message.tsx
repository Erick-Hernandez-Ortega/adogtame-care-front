import type { ComponentProps, ReactElement } from 'react';

import { Message as ShadcnMessage } from '@/shared/ui/message';
import { MessageAvatar } from './message-avatar';
import { MessageContent } from './message-content';
import { MessageFooter } from './message-footer';
import { MessageGroup } from './message-group';
import { MessageHeader } from './message-header';

type ShadcnMessageProps = ComponentProps<typeof ShadcnMessage>;

/** Props of `Message`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageProps extends ShadcnMessageProps {
    /**
     * Side of the conversation: `start` or `end`.
     * @default 'start'
     */
    align?: ShadcnMessageProps['align'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageProps['children'];
}

interface MessageParts {
    Group: typeof MessageGroup;
    Avatar: typeof MessageAvatar;
    Content: typeof MessageContent;
    Header: typeof MessageHeader;
    Footer: typeof MessageFooter;
}

function MessageRoot(props: MessageProps): ReactElement {
    return <ShadcnMessage {...props} />;
}

/**
 * Message row with avatar and content.
 *
 * Parts: `Message.Group`, `Message.Avatar`, `Message.Content`, `Message.Header`,
 * `Message.Footer`.
 *
 * @example
 * <Message align="start">
 *     <Message.Content>{body}</Message.Content>
 * </Message>
 */
export const Message: typeof MessageRoot & MessageParts = Object.assign(MessageRoot, {
    Group: MessageGroup,
    Avatar: MessageAvatar,
    Content: MessageContent,
    Header: MessageHeader,
    Footer: MessageFooter,
});
