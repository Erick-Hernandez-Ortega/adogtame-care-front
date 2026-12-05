import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { DropdownMenuItem as ShadcnDropdownMenuItem } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuItemProps = ComponentProps<typeof ShadcnDropdownMenuItem>;

/** Props of `DropdownMenu.Item`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuItemProps extends ShadcnDropdownMenuItemProps {
    /**
     * Style: `default` or `destructive`.
     * @default 'default'
     */
    variant?: ShadcnDropdownMenuItemProps['variant'];
    /** Called when the item is selected. */
    onClick?: ShadcnDropdownMenuItemProps['onClick'];
    /**
     * Adds left padding to align with items that have an indicator.
     * @default false
     */
    inset?: ShadcnDropdownMenuItemProps['inset'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnDropdownMenuItemProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: string;
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuItemProps['children'];
}

/**
 * Selectable action.
 * Use it as `DropdownMenu.Item`.
 */
export function DropdownMenuItem({ className, ...props }: DropdownMenuItemProps): ReactElement {
    return (
        <ShadcnDropdownMenuItem
            className={cn('rounded-lg px-3 py-2.5 text-sm', className)}
            {...props}
        />
    );
}
