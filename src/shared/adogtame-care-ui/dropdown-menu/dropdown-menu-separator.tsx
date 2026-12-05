import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuSeparator as ShadcnDropdownMenuSeparator } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuSeparatorProps = ComponentProps<typeof ShadcnDropdownMenuSeparator>;

/** Props of `DropdownMenu.Separator`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuSeparatorProps extends ShadcnDropdownMenuSeparatorProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuSeparatorProps['className'];
}

/**
 * Divider between items.
 * Use it as `DropdownMenu.Separator`.
 */
export function DropdownMenuSeparator(props: DropdownMenuSeparatorProps): ReactElement {
    return <ShadcnDropdownMenuSeparator {...props} />;
}
