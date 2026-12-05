import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuGroup as ShadcnDropdownMenuGroup } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuGroupProps = ComponentProps<typeof ShadcnDropdownMenuGroup>;

/** Props of `DropdownMenu.Group`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuGroupProps extends ShadcnDropdownMenuGroupProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuGroupProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuGroupProps['children'];
}

/**
 * Groups related items.
 * Use it as `DropdownMenu.Group`.
 */
export function DropdownMenuGroup(props: DropdownMenuGroupProps): ReactElement {
    return <ShadcnDropdownMenuGroup {...props} />;
}
