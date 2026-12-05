import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { InputGroupButton as ShadcnInputGroupButton } from '@/shared/ui/input-group';

type ShadcnInputGroupButtonProps = ComponentProps<typeof ShadcnInputGroupButton>;

/** Props of `InputGroup.Button`. Every other prop of the shadcn primitive is accepted too. */
export interface InputGroupButtonProps extends ShadcnInputGroupButtonProps {
    /**
     * Size: `xs`, `sm`, `icon-xs` or `icon-sm`.
     * @default 'xs'
     */
    size?: ShadcnInputGroupButtonProps['size'];
    /**
     * Native button type.
     * @default 'button'
     */
    type?: ShadcnInputGroupButtonProps['type'];
    /**
     * Button style.
     * @default 'ghost'
     */
    variant?: ShadcnInputGroupButtonProps['variant'];
    /** Extra classes, merged after the component's own styles. */
    className?: string;
    /** Content rendered inside. */
    children?: ShadcnInputGroupButtonProps['children'];
}

/**
 * Button placed inside an addon.
 * Use it as `InputGroup.Button`.
 */
export function InputGroupButton({ className, ...props }: InputGroupButtonProps): ReactElement {
    return <ShadcnInputGroupButton className={cn('rounded-lg', className)} {...props} />;
}
