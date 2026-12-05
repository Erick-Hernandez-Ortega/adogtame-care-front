import type { ComponentProps, ReactElement } from 'react';

import { MessageHeader as ShadcnMessageHeader } from '@/shared/ui/message';

type ShadcnMessageHeaderProps = ComponentProps<typeof ShadcnMessageHeader>;

/** Props of `Message.Header`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageHeaderProps extends ShadcnMessageHeaderProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageHeaderProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageHeaderProps['children'];
}

/**
 * Text above the content, such as the author.
 * Use it as `Message.Header`.
 */
export function MessageHeader(props: MessageHeaderProps): ReactElement {
    return <ShadcnMessageHeader {...props} />;
}
