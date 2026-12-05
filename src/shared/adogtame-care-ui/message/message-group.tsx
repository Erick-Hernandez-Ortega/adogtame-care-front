import type { ComponentProps, ReactElement } from 'react';

import { MessageGroup as ShadcnMessageGroup } from '@/shared/ui/message';

type ShadcnMessageGroupProps = ComponentProps<typeof ShadcnMessageGroup>;

/** Props of `Message.Group`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageGroupProps extends ShadcnMessageGroupProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageGroupProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageGroupProps['children'];
}

/**
 * Stacks consecutive messages.
 * Use it as `Message.Group`.
 */
export function MessageGroup(props: MessageGroupProps): ReactElement {
    return <ShadcnMessageGroup {...props} />;
}
