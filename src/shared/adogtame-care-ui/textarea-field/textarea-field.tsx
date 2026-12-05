import type { ReactElement } from 'react';

import { FieldError } from '@/shared/adogtame-care-ui/field-error/field-error';
import { Label } from '@/shared/adogtame-care-ui/label/label';
import { Textarea, type TextareaProps } from '@/shared/adogtame-care-ui/textarea/textarea';

/** Props of `TextareaField`. Every other prop of `Textarea` is accepted too. */
export interface TextareaFieldProps extends TextareaProps {
    /** Field name, also used as the id. */
    name: string;
    /** Visible label. */
    label: string;
    /** Translated problem of the value. */
    error?: string | undefined;
}

/**
 * Labelled multiline field with its error.
 *
 * @example
 * <TextareaField name="notes" label={m.health_field_notes()} />
 */
export function TextareaField(props: TextareaFieldProps): ReactElement {
    const { name, label, error, ...textareaProps }: TextareaFieldProps = props;

    return (
        <div className="flex flex-col gap-1.5">
            <Label htmlFor={name}>{label}</Label>
            <Textarea
                id={name}
                name={name}
                rows={3}
                aria-invalid={error !== undefined}
                aria-describedby={error === undefined ? undefined : `${name}-error`}
                {...textareaProps}
            />
            <FieldError id={`${name}-error`} message={error} />
        </div>
    );
}
