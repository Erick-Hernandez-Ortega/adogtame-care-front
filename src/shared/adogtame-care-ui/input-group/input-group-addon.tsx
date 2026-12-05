import type { ComponentProps, ReactElement } from 'react';

import { InputGroupAddon as ShadcnInputGroupAddon } from '@/shared/ui/input-group';

type ShadcnInputGroupAddonProps = ComponentProps<typeof ShadcnInputGroupAddon>;

/** Props of `InputGroup.Addon`. Every other prop of the shadcn primitive is accepted too. */
export interface InputGroupAddonProps extends ShadcnInputGroupAddonProps {
    /**
     * Position: `inline-start`, `inline-end`, `block-start` or `block-end`.
     * @default 'inline-start'
     */
    align?: ShadcnInputGroupAddonProps['align'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnInputGroupAddonProps['className'];
    /** Content rendered inside. */
    children?: ShadcnInputGroupAddonProps['children'];
}

/**
 * Content attached to the field. Clicking it focuses the field.
 * Use it as `InputGroup.Addon`.
 */
export function InputGroupAddon(props: InputGroupAddonProps): ReactElement {
    return <ShadcnInputGroupAddon {...props} />;
}
