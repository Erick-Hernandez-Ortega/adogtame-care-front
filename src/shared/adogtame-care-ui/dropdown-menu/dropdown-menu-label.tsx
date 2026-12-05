import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuLabel as ShadcnDropdownMenuLabel } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuLabelProps = ComponentProps<typeof ShadcnDropdownMenuLabel>;

/** Props of `DropdownMenu.Label`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuLabelProps extends ShadcnDropdownMenuLabelProps {
    /**
     * Adds left padding to align with items that have an indicator.
     * @default false
     */
    inset?: ShadcnDropdownMenuLabelProps['inset'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuLabelProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuLabelProps['children'];
}

/**
 * Title of a group. Use it inside `DropdownMenu.Group`.
 * Use it as `DropdownMenu.Label`.
 */
export function DropdownMenuLabel(props: DropdownMenuLabelProps): ReactElement {
    return <ShadcnDropdownMenuLabel {...props} />;
}
