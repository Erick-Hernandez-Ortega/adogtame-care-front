import type { ComponentProps, ReactElement } from 'react';

import { InputGroupText as ShadcnInputGroupText } from '@/shared/ui/input-group';

type ShadcnInputGroupTextProps = ComponentProps<typeof ShadcnInputGroupText>;

/** Props of `InputGroup.Text`. Every other prop of the shadcn primitive is accepted too. */
export interface InputGroupTextProps extends ShadcnInputGroupTextProps {
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnInputGroupTextProps['className'];
    /** Content rendered inside. */
    children?: ShadcnInputGroupTextProps['children'];
}

/**
 * Static text inside an addon.
 * Use it as `InputGroup.Text`.
 */
export function InputGroupText(props: InputGroupTextProps): ReactElement {
    return <ShadcnInputGroupText {...props} />;
}
