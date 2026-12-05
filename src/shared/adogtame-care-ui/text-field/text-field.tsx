import type { ReactElement } from 'react';

import { FieldError } from '@/shared/adogtame-care-ui/field-error/field-error';
import { Input, type InputProps } from '@/shared/adogtame-care-ui/input/input';
import { Label } from '@/shared/adogtame-care-ui/label/label';

/** Props of `TextField`. Every other prop of `Input` is accepted too. */
export interface TextFieldProps extends InputProps {
    /** Field name, also used as the id. */
    name: string;
    /** Visible label. */
    label: string;
    /** Translated problem of the value. */
    error?: string | undefined;
}

/**
 * Labelled single line field with its error.
 *
 * @example
 * <TextField name="color" label={m.pet_field_color()} />
 */
export function TextField({ name, label, error, ...inputProps }: TextFieldProps): ReactElement {
    return (
        <div className="flex flex-col gap-1.5">
            <Label htmlFor={name}>{label}</Label>
            <Input
                id={name}
                name={name}
                aria-invalid={error !== undefined}
                aria-describedby={error === undefined ? undefined : `${name}-error`}
                {...inputProps}
            />
            <FieldError id={`${name}-error`} message={error} />
        </div>
    );
}
