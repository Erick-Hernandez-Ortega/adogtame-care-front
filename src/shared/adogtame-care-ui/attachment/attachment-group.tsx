import type { ComponentProps, ReactElement } from 'react';

import { AttachmentGroup as ShadcnAttachmentGroup } from '@/shared/ui/attachment';

type ShadcnAttachmentGroupProps = ComponentProps<typeof ShadcnAttachmentGroup>;

/** Props of `Attachment.Group`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentGroupProps extends ShadcnAttachmentGroupProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentGroupProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentGroupProps['children'];
}

/**
 * Horizontally scrollable list of attachments.
 * Use it as `Attachment.Group`.
 */
export function AttachmentGroup(props: AttachmentGroupProps): ReactElement {
    return <ShadcnAttachmentGroup {...props} />;
}
