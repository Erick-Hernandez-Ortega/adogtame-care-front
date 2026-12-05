import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuPortal as ShadcnDropdownMenuPortal } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuPortalProps = ComponentProps<typeof ShadcnDropdownMenuPortal>;

/** Props of `DropdownMenu.Portal`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuPortalProps extends ShadcnDropdownMenuPortalProps {
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuPortalProps['children'];
}

/**
 * Renders its children outside the DOM hierarchy.
 * Use it as `DropdownMenu.Portal`.
 */
export function DropdownMenuPortal(props: DropdownMenuPortalProps): ReactElement {
    return <ShadcnDropdownMenuPortal {...props} />;
}
