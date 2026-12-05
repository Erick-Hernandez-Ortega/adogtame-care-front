import type { ComponentProps, ReactElement } from 'react';

import { cn } from '@/shared/lib/utils';
import { Textarea as ShadcnTextarea } from '@/shared/ui/textarea';

type ShadcnTextareaProps = ComponentProps<typeof ShadcnTextarea>;

/** Props of `Textarea`. Every other prop of the shadcn primitive is accepted too. */
export interface TextareaProps extends ShadcnTextareaProps {
    /** Current value (controlled). */
    value?: ShadcnTextareaProps['value'];
    /** Initial value (uncontrolled). */
    defaultValue?: ShadcnTextareaProps['defaultValue'];
    /** Called when the value changes. */
    onChange?: ShadcnTextareaProps['onChange'];
    /** Hint shown while empty. Not a replacement for a label. */
    placeholder?: ShadcnTextareaProps['placeholder'];
    /** Visible number of lines. */
    rows?: ShadcnTextareaProps['rows'];
    /** Marks the field as invalid. */
    'aria-invalid'?: ShadcnTextareaProps['aria-invalid'];
    /**
     * Blocks user interaction.
     * @default false
     */
    disabled?: ShadcnTextareaProps['disabled'];
    /** Extra classes, merged after the component's own styles. */
    className?: ShadcnTextareaProps['className'];
}

function TextareaRoot({ className, ...props }: TextareaProps): ReactElement {
    return (
        <ShadcnTextarea
            className={cn('bg-card rounded-xl px-4 py-3 text-base md:text-sm', className)}
            {...props}
        />
    );
}

/**
 * Multiline text field. Pair it with a `Label`.
 *
 * @example
 * <Textarea id="notes" name="notes" />
 */
export const Textarea: typeof TextareaRoot = TextareaRoot;
