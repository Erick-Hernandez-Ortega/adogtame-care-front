import type { ComponentProps, ReactElement } from 'react';

import { AttachmentActions as ShadcnAttachmentActions } from '@/shared/ui/attachment';

type ShadcnAttachmentActionsProps = ComponentProps<typeof ShadcnAttachmentActions>;

/** Props of `Attachment.Actions`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentActionsProps extends ShadcnAttachmentActionsProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentActionsProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentActionsProps['children'];
}

/**
 * Container for the action buttons.
 * Use it as `Attachment.Actions`.
 */
export function AttachmentActions(props: AttachmentActionsProps): ReactElement {
    return <ShadcnAttachmentActions {...props} />;
}
