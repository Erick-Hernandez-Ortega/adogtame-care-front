import type { ComponentProps, ReactElement } from 'react';

import { AttachmentDescription as ShadcnAttachmentDescription } from '@/shared/ui/attachment';

type ShadcnAttachmentDescriptionProps = ComponentProps<typeof ShadcnAttachmentDescription>;

/** Props of `Attachment.Description`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentDescriptionProps extends ShadcnAttachmentDescriptionProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentDescriptionProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentDescriptionProps['children'];
}

/**
 * Secondary details such as size or status.
 * Use it as `Attachment.Description`.
 */
export function AttachmentDescription(props: AttachmentDescriptionProps): ReactElement {
    return <ShadcnAttachmentDescription {...props} />;
}
