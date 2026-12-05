import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuShortcut as ShadcnDropdownMenuShortcut } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuShortcutProps = ComponentProps<typeof ShadcnDropdownMenuShortcut>;

/** Props of `DropdownMenu.Shortcut`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuShortcutProps extends ShadcnDropdownMenuShortcutProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuShortcutProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuShortcutProps['children'];
}

/**
 * Keyboard shortcut hint aligned to the right.
 * Use it as `DropdownMenu.Shortcut`.
 */
export function DropdownMenuShortcut(props: DropdownMenuShortcutProps): ReactElement {
    return <ShadcnDropdownMenuShortcut {...props} />;
}
