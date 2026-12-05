import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuTrigger as ShadcnDropdownMenuTrigger } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuTriggerProps = ComponentProps<typeof ShadcnDropdownMenuTrigger>;

/** Props of `DropdownMenu.Trigger`. Every other prop of the shadcn primitive is accepted too. */
export interface DropdownMenuTriggerProps extends ShadcnDropdownMenuTriggerProps {
    /** Replaces the rendered element or composes it with another component. */
    render?: ShadcnDropdownMenuTriggerProps['render'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnDropdownMenuTriggerProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuTriggerProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuTriggerProps['children'];
}

/**
 * Element that opens the menu.
 * Use it as `DropdownMenu.Trigger`.
 */
export function DropdownMenuTrigger(props: DropdownMenuTriggerProps): ReactElement {
    return <ShadcnDropdownMenuTrigger {...props} />;
}
