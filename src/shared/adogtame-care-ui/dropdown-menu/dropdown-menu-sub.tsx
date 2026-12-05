import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuSub as ShadcnDropdownMenuSub } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuSubProps = ComponentProps<typeof ShadcnDropdownMenuSub>;

/** Props of `DropdownMenu.Sub`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuSubProps extends ShadcnDropdownMenuSubProps {
    /** Whether the popup is open (controlled). */
    open?: ShadcnDropdownMenuSubProps['open'];
    /**
     * Whether it starts open (uncontrolled).
     * @default false
     */
    defaultOpen?: ShadcnDropdownMenuSubProps['defaultOpen'];
    /** Called when the popup opens or closes. */
    onOpenChange?: ShadcnDropdownMenuSubProps['onOpenChange'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuSubProps['children'];
}

/**
 * Root of a nested menu.
 * Use it as `DropdownMenu.Sub`.
 */
export function DropdownMenuSub(props: DropdownMenuSubProps): ReactElement {
    return <ShadcnDropdownMenuSub {...props} />;
}
