import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { DropdownMenuContent as ShadcnDropdownMenuContent } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuContentProps = ComponentProps<typeof ShadcnDropdownMenuContent>;

/** Props of `DropdownMenu.Content`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuContentProps extends ShadcnDropdownMenuContentProps {
    /**
     * Preferred side of the trigger where the popup opens.
     * @default 'bottom'
     */
    side?: ShadcnDropdownMenuContentProps['side'];
    /**
     * Alignment of the popup relative to the trigger.
     * @default 'start'
     */
    align?: ShadcnDropdownMenuContentProps['align'];
    /**
     * Distance in pixels between the trigger and the popup.
     * @default 4
     */
    sideOffset?: ShadcnDropdownMenuContentProps['sideOffset'];
    /**
     * Offset in pixels along the alignment axis.
     * @default 0
     */
    alignOffset?: ShadcnDropdownMenuContentProps['alignOffset'];
    /** Extra classes, merged after the component's own styles. */
    className?: string;
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuContentProps['children'];
}

/**
 * Popup that holds the items. Includes its own portal.
 * Use it as `DropdownMenu.Content`.
 */
export function DropdownMenuContent({
    className,
    ...props
}: DropdownMenuContentProps): ReactElement {
    return (
        <ShadcnDropdownMenuContent
            className={cn('min-w-48 rounded-xl p-1', className)}
            {...props}
        />
    );
}
