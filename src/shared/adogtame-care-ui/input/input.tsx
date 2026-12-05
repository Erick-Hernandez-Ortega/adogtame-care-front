import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { Input as ShadcnInput } from '@/shared/ui/input';

type ShadcnInputProps = ComponentProps<typeof ShadcnInput>;

/** Props of `Input`. Every other prop of the shadcn primitive is accepted too. */
export interface InputProps extends ShadcnInputProps {
    /** Native input type. */
    type?: ShadcnInputProps['type'];
    /** Current value (controlled). */
    value?: ShadcnInputProps['value'];
    /** Initial value (uncontrolled). */
    defaultValue?: ShadcnInputProps['defaultValue'];
    /** Called when the value changes. */
    onChange?: ShadcnInputProps['onChange'];
    /** Hint shown while empty. Not a replacement for a label. */
    placeholder?: ShadcnInputProps['placeholder'];
    /** Marks the field as invalid. */
    'aria-invalid'?: ShadcnInputProps['aria-invalid'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnInputProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnInputProps['className'];
}

function InputRoot({ className, ...props }: InputProps): ReactElement {
    return (
        <ShadcnInput
            className={cn('bg-card h-11 rounded-xl px-4 text-base md:text-sm', className)}
            {...props}
        />
    );
}

/**
 * Single line text field. Pair it with a `Label`.
 *
 * @example
 * <Input id="pet-name" name="name" />
 */
export const Input: typeof InputRoot = InputRoot;
