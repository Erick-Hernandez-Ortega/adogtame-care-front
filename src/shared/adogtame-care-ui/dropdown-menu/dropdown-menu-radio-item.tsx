import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuRadioItem as ShadcnDropdownMenuRadioItem } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuRadioItemProps = ComponentProps<typeof ShadcnDropdownMenuRadioItem>;

/** Props of `DropdownMenu.RadioItem`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuRadioItemProps extends ShadcnDropdownMenuRadioItemProps {
    /** Value represented by this option. */
    value: ShadcnDropdownMenuRadioItemProps['value'];
    /**
     * Adds left padding to align with items that have an indicator.
     * @default false
     */
    inset?: ShadcnDropdownMenuRadioItemProps['inset'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnDropdownMenuRadioItemProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuRadioItemProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuRadioItemProps['children'];
}

/**
 * Option inside a `DropdownMenu.RadioGroup`.
 * Use it as `DropdownMenu.RadioItem`.
 */
export function DropdownMenuRadioItem(props: DropdownMenuRadioItemProps): ReactElement {
    return <ShadcnDropdownMenuRadioItem {...props} />;
}
