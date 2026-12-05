import type { ComponentProps, ReactElement } from 'react';

import { DropdownMenuRadioGroup as ShadcnDropdownMenuRadioGroup } from '@/shared/ui/dropdown-menu';

type ShadcnDropdownMenuRadioGroupProps = ComponentProps<typeof ShadcnDropdownMenuRadioGroup>;

/**
 * Props of `DropdownMenu.RadioGroup`. Every other prop of the shadcn primitive is accepted
 * too.
 */
export interface DropdownMenuRadioGroupProps extends ShadcnDropdownMenuRadioGroupProps {
    /** Selected value (controlled). */
    value?: ShadcnDropdownMenuRadioGroupProps['value'];
    /** Called when the selection changes. */
    onValueChange?: ShadcnDropdownMenuRadioGroupProps['onValueChange'];
    /** Content rendered inside. */
    children?: ShadcnDropdownMenuRadioGroupProps['children'];
}

/**
 * Set of mutually exclusive items.
 * Use it as `DropdownMenu.RadioGroup`.
 */
export function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps): ReactElement {
    return <ShadcnDropdownMenuRadioGroup {...props} />;
}
