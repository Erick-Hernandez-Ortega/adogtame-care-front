import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuSubTrigger as ShadcnDropdownMenuSubTrigger } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuSubTriggerProps = ComponentProps<typeof ShadcnDropdownMenuSubTrigger>;

/**
 * Props of `DropdownMenu.SubTrigger`. Every other prop of the shadcn primitive is accepted
 * too.
 */
export interface DropdownMenuSubTriggerProps extends ShadcnDropdownMenuSubTriggerProps {
    /**
     * Adds left padding to align with items that have an indicator.
     * @default false
     */
    inset?: ShadcnDropdownMenuSubTriggerProps['inset'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnDropdownMenuSubTriggerProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuSubTriggerProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuSubTriggerProps['children'];
}

/**
 * Item that opens a nested menu.
 * Use it as `DropdownMenu.SubTrigger`.
 */
export function DropdownMenuSubTrigger(props: DropdownMenuSubTriggerProps): ReactElement {
    return <ShadcnDropdownMenuSubTrigger {...props} />;
}
