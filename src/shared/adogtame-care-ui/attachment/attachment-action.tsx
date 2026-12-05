import type { ComponentProps, ReactElement } from 'react';

import { AttachmentAction as ShadcnAttachmentAction } from '@/shared/ui/attachment';

type ShadcnAttachmentActionProps = ComponentProps<typeof ShadcnAttachmentAction>;

/** Props of `Attachment.Action`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentActionProps extends ShadcnAttachmentActionProps {
    /**
     * Button style.
     * @default 'ghost'
     */
    variant?: ShadcnAttachmentActionProps['variant'];
    /**
     * Button size.
     * @default 'icon-xs'
     */
    size?: ShadcnAttachmentActionProps['size'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentActionProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentActionProps['children'];
}

/**
 * Button acting on the attachment. Icon only: give it an `aria-label`.
 * Use it as `Attachment.Action`.
 */
export function AttachmentAction(props: AttachmentActionProps): ReactElement {
    return <ShadcnAttachmentAction {...props} />;
}
