import type { ComponentProps, ReactElement } from 'react';

import { MessageFooter as ShadcnMessageFooter } from '@/shared/ui/message';

type ShadcnMessageFooterProps = ComponentProps<typeof ShadcnMessageFooter>;

/** Props of `Message.Footer`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageFooterProps extends ShadcnMessageFooterProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageFooterProps['className'];
    /** Content rendered inside. */
    children?: ShadcnMessageFooterProps['children'];
}

/**
 * Text below the content, such as the time.
 * Use it as `Message.Footer`.
 */
export function MessageFooter(props: MessageFooterProps): ReactElement {
    return <ShadcnMessageFooter {...props} />;
}
