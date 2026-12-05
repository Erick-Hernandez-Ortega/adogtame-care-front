import { ArrowDownIcon } from 'lucide-react';
import type { ComponentProps, ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';
import { MessageScrollerButton as ShadcnMessageScrollerButton } from '@/shared/ui/message-scroller';

type ShadcnMessageScrollerButtonProps = ComponentProps<typeof ShadcnMessageScrollerButton>;

/** Props of `MessageScroller.Button`. Every other prop of the shadcn primitive is accepted too. */
export interface MessageScrollerButtonProps extends ShadcnMessageScrollerButtonProps {
    /**
     * Destination: `start` or `end`.
     * @default 'end'
     */
    direction?: ShadcnMessageScrollerButtonProps['direction'];
    /**
     * Button style.
     * @default 'secondary'
     */
    variant?: ShadcnMessageScrollerButtonProps['variant'];
    /**
     * Button size.
     * @default 'icon-sm'
     */
    size?: ShadcnMessageScrollerButtonProps['size'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnMessageScrollerButtonProps['className'];
    /** Custom content. Replaces the default icon and label. */
    children?: ShadcnMessageScrollerButtonProps['children'];
}

/**
 * Jumps to one end. Has a translated accessible label by default.
 * Use it as `MessageScroller.Button`.
 */
export function MessageScrollerButton({
    children,
    direction = 'end',
    ...props
}: MessageScrollerButtonProps): ReactElement {
    const label: string = direction === 'end' ? m.scroll_to_end() : m.scroll_to_start();

    return (
        <ShadcnMessageScrollerButton direction={direction} {...props}>
            {children ?? (
                <>
                    <ArrowDownIcon aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                </>
            )}
        </ShadcnMessageScrollerButton>
    );
}
