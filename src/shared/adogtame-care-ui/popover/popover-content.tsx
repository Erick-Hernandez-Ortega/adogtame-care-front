import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { PopoverContent as ShadcnPopoverContent } from '@/shared/ui/popover';

type ShadcnPopoverContentProps = ComponentProps<typeof ShadcnPopoverContent>;

/** Props of `Popover.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface PopoverContentProps extends ShadcnPopoverContentProps {
    /**
     * Alignment of the popup relative to the trigger.
     * @default 'center'
     */
    align?: ShadcnPopoverContentProps['align'];
    /** Extra classes, merged after the component's own styles. */
    className?: string;
    /** Content rendered inside. */
    children?: ShadcnPopoverContentProps['children'];
}

/** The floating panel. Includes its portal. Use it as `Popover.Content`. */
export function PopoverContent({ className, ...props }: PopoverContentProps): ReactElement {
    return (
        <ShadcnPopoverContent
            className={cn('shadow-soft ring-foreground/5 rounded-2xl', className)}
            {...props}
        />
    );
}
