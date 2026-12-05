import type { ComponentProps, ReactElement } from 'react';

import { Popover as ShadcnPopover } from '@/shared/ui/popover';
import { PopoverContent } from './popover-content';
import { PopoverTrigger } from './popover-trigger';

type ShadcnPopoverProps = ComponentProps<typeof ShadcnPopover>;

/** Props of `Popover`. Every other prop of the shadcn primitive is accepted too. */
export interface PopoverProps extends ShadcnPopoverProps {
    /** Whether the popup is open (controlled). */
    open?: ShadcnPopoverProps['open'];
    /** Called when the popup opens or closes. */
    onOpenChange?: ShadcnPopoverProps['onOpenChange'];
    /** Content rendered inside. */
    children?: ShadcnPopoverProps['children'];
}

interface PopoverParts {
    Trigger: typeof PopoverTrigger;
    Content: typeof PopoverContent;
}

function PopoverRoot(props: PopoverProps): ReactElement {
    return <ShadcnPopover {...props} />;
}

/**
 * Floating panel opened by a trigger.
 *
 * Parts: `Popover.Trigger`, `Popover.Content`.
 *
 * @example
 * <Popover>
 *     <Popover.Trigger>{m.open()}</Popover.Trigger>
 *     <Popover.Content>{panel}</Popover.Content>
 * </Popover>
 */
export const Popover: typeof PopoverRoot & PopoverParts = Object.assign(PopoverRoot, {
    Trigger: PopoverTrigger,
    Content: PopoverContent,
});
