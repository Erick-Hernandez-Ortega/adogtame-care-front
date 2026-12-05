import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuCheckboxItem as ShadcnDropdownMenuCheckboxItem } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuCheckboxItemProps = ComponentProps<typeof ShadcnDropdownMenuCheckboxItem>;

/**
 * Props of `DropdownMenu.CheckboxItem`. Every other prop of the shadcn primitive is accepted
 * too.
 */
export interface DropdownMenuCheckboxItemProps extends ShadcnDropdownMenuCheckboxItemProps {
    /** Whether the option is on (controlled). */
    checked?: ShadcnDropdownMenuCheckboxItemProps['checked'];
    /** Called when the option changes. */
    onCheckedChange?: ShadcnDropdownMenuCheckboxItemProps['onCheckedChange'];
    /**
     * Adds left padding to align with items that have an indicator.
     * @default false
     */
    inset?: ShadcnDropdownMenuCheckboxItemProps['inset'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnDropdownMenuCheckboxItemProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuCheckboxItemProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuCheckboxItemProps['children'];
}

/**
 * Item that toggles an option.
 * Use it as `DropdownMenu.CheckboxItem`.
 */
export function DropdownMenuCheckboxItem(props: DropdownMenuCheckboxItemProps): ReactElement {
    return <ShadcnDropdownMenuCheckboxItem {...props} />;
}
