import type { ComponentProps, ReactElement } from 'react';

import { AttachmentMedia as ShadcnAttachmentMedia } from '@/shared/ui/attachment';

type ShadcnAttachmentMediaProps = ComponentProps<typeof ShadcnAttachmentMedia>;

/** Props of `Attachment.Media`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentMediaProps extends ShadcnAttachmentMediaProps {
    /**
     * Content type: `icon` or `image`.
     * @default 'icon'
     */
    variant?: ShadcnAttachmentMediaProps['variant'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentMediaProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentMediaProps['children'];
}

/**
 * Icon or image preview of the attachment.
 * Use it as `Attachment.Media`.
 */
export function AttachmentMedia(props: AttachmentMediaProps): ReactElement {
    return <ShadcnAttachmentMedia {...props} />;
}
