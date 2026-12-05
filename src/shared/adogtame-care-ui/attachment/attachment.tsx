import type { ComponentProps, ReactElement } from 'react';

import { Attachment as ShadcnAttachment } from '@/shared/ui/attachment';
import { AttachmentAction } from './attachment-action';
import { AttachmentActions } from './attachment-actions';
import { AttachmentContent } from './attachment-content';
import { AttachmentDescription } from './attachment-description';
import { AttachmentGroup } from './attachment-group';
import { AttachmentMedia } from './attachment-media';
import { AttachmentTitle } from './attachment-title';
import { AttachmentTrigger } from './attachment-trigger';

type ShadcnAttachmentProps = ComponentProps<typeof ShadcnAttachment>;

/** Props of `Attachment`. Every other prop of the shadcn primitive is accepted too. */
export interface AttachmentProps extends ShadcnAttachmentProps {
    /**
     * Upload lifecycle state, reflected in the styles.
     * @default 'done'
     */
    state?: ShadcnAttachmentProps['state'];
    /**
     * Visual size: `default`, `sm` or `xs`.
     * @default 'default'
     */
    size?: ShadcnAttachmentProps['size'];
    /**
     * Layout direction: `horizontal` or `vertical`.
     * @default 'horizontal'
     */
    orientation?: ShadcnAttachmentProps['orientation'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnAttachmentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnAttachmentProps['children'];
}

interface AttachmentParts {
    Group: typeof AttachmentGroup;
    Media: typeof AttachmentMedia;
    Content: typeof AttachmentContent;
    Title: typeof AttachmentTitle;
    Description: typeof AttachmentDescription;
    Actions: typeof AttachmentActions;
    Action: typeof AttachmentAction;
    Trigger: typeof AttachmentTrigger;
}

function AttachmentRoot(props: AttachmentProps): ReactElement {
    return <ShadcnAttachment {...props} />;
}

/**
 * A file or media item with its state and actions.
 *
 * Parts: `Attachment.Group`, `Attachment.Media`, `Attachment.Content`, `Attachment.Title`,
 * `Attachment.Description`, `Attachment.Actions`, `Attachment.Action`, `Attachment.Trigger`.
 *
 * @example
 * <Attachment state="done">
 *     <Attachment.Content>
 *         <Attachment.Title>{fileName}</Attachment.Title>
 *     </Attachment.Content>
 * </Attachment>
 */
export const Attachment: typeof AttachmentRoot & AttachmentParts = Object.assign(AttachmentRoot, {
    Group: AttachmentGroup,
    Media: AttachmentMedia,
    Content: AttachmentContent,
    Title: AttachmentTitle,
    Description: AttachmentDescription,
    Actions: AttachmentActions,
    Action: AttachmentAction,
    Trigger: AttachmentTrigger,
});
