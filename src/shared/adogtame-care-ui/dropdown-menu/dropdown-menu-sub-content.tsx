import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuSubContent as ShadcnDropdownMenuSubContent } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuSubContentProps = ComponentProps<typeof ShadcnDropdownMenuSubContent>;

/**
 * Props of `DropdownMenu.SubContent`. Every other prop of the shadcn primitive is accepted
 * too.
 */
export interface DropdownMenuSubContentProps extends ShadcnDropdownMenuSubContentProps {
    /**
     * Preferred side of the trigger where the popup opens.
     * @default 'right'
     */
    side?: ShadcnDropdownMenuSubContentProps['side'];
    /**
     * Alignment of the popup relative to the trigger.
     * @default 'start'
     */
    align?: ShadcnDropdownMenuSubContentProps['align'];
    /**
     * Distance in pixels between the trigger and the popup.
     * @default 0
     */
    sideOffset?: ShadcnDropdownMenuSubContentProps['sideOffset'];
    /**
     * Offset in pixels along the alignment axis.
     * @default -3
     */
    alignOffset?: ShadcnDropdownMenuSubContentProps['alignOffset'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnDropdownMenuSubContentProps['className'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuSubContentProps['children'];
}

/**
 * Popup of a nested menu.
 * Use it as `DropdownMenu.SubContent`.
 */
export function DropdownMenuSubContent(props: DropdownMenuSubContentProps): ReactElement {
    return <ShadcnDropdownMenuSubContent {...props} />;
}
