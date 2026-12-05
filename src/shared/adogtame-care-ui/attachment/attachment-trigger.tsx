import type { ComponentProps, ReactElement } from 'react';

import { AttachmentTrigger as ShadcnAttachmentTrigger } from '@/shared/ui/attachment';

type ShadcnAttachmentTriggerProps = ComponentProps<typeof ShadcnAttachmentTrigger>;

/** Props of `Attachment.Trigger`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentTriggerProps extends ShadcnAttachmentTriggerProps {
    /** Replaces the rendered element or composes it with another component. */
    render?: ShadcnAttachmentTriggerProps['render'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentTriggerProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentTriggerProps['children'];
}

/**
 * Invisible button covering the whole attachment.
 * Use it as `Attachment.Trigger`.
 */
export function AttachmentTrigger(props: AttachmentTriggerProps): ReactElement {
    return <ShadcnAttachmentTrigger {...props} />;
}
