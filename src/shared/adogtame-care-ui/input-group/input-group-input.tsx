import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { InputGroupInput as ShadcnInputGroupInput } from '@/shared/ui/input-group';

type ShadcnInputGroupInputProps = ComponentProps<typeof ShadcnInputGroupInput>;

/** Props of `InputGroup.Input`. Every other prop of the shadcn primitive is accepted too. */
export interface InputGroupInputProps extends ShadcnInputGroupInputProps {
    /** Hint shown while empty. */
    placeholder?: ShadcnInputGroupInputProps['placeholder'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnInputGroupInputProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnInputGroupInputProps['className'];
}

/**
 * Single line field of the group.
 * Use it as `InputGroup.Input`.
 */
export function InputGroupInput({ className, ...props }: InputGroupInputProps): ReactElement {
    return (
        <ShadcnInputGroupInput
            className={cn('h-full text-base md:text-sm', className)}
            {...props}
        />
    );
}
