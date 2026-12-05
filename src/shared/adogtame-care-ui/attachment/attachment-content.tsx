import type { ComponentProps, ReactElement } from 'react';

import { AttachmentContent as ShadcnAttachmentContent } from '@/shared/ui/attachment';

type ShadcnAttachmentContentProps = ComponentProps<typeof ShadcnAttachmentContent>;

/** Props of `Attachment.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentContentProps extends ShadcnAttachmentContentProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentContentProps['children'];
}

/**
 * Wrapper for the title and description.
 * Use it as `Attachment.Content`.
 */
export function AttachmentContent(props: AttachmentContentProps): ReactElement {
    return <ShadcnAttachmentContent {...props} />;
}
