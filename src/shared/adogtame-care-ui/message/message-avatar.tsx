import type { ComponentProps, ReactElement } from 'react';

import { MessageAvatar as ShadcnMessageAvatar } from '@/shared/ui/message';

type ShadcnMessageAvatarProps = ComponentProps<typeof ShadcnMessageAvatar>;

/** Props of `Message.Avatar`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageAvatarProps extends ShadcnMessageAvatarProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageAvatarProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageAvatarProps['children'];
}

/**
 * Picture or initials of the author.
 * Use it as `Message.Avatar`.
 */
export function MessageAvatar(props: MessageAvatarProps): ReactElement {
    return <ShadcnMessageAvatar {...props} />;
}
