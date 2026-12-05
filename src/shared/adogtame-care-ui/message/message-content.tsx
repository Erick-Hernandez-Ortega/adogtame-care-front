import type { ComponentProps, ReactElement } from 'react';

import { MessageContent as ShadcnMessageContent } from '@/shared/ui/message';

type ShadcnMessageContentProps = ComponentProps<typeof ShadcnMessageContent>;

/** Props of `Message.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageContentProps extends ShadcnMessageContentProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageContentProps['children'];
}

/**
 * Body of the message.
 * Use it as `Message.Content`.
 */
export function MessageContent(props: MessageContentProps): ReactElement {
    return <ShadcnMessageContent {...props} />;
}
