import type { ComponentProps, ReactElement } from 'react';

import { AttachmentTitle as ShadcnAttachmentTitle } from '@/shared/ui/attachment';

type ShadcnAttachmentTitleProps = ComponentProps<typeof ShadcnAttachmentTitle>;

/** Props of `Attachment.Title`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentTitleProps extends ShadcnAttachmentTitleProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentTitleProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentTitleProps['children'];
}

/**
 * File name, truncated to one line.
 * Use it as `Attachment.Title`.
 */
export function AttachmentTitle(props: AttachmentTitleProps): ReactElement {
    return <ShadcnAttachmentTitle {...props} />;
}
