import type { ReactElement } from 'react';

import { FieldError } from '@/shared/adogtame-care-ui/field-error/field-error';
import { Input, type InputProps } from '@/shared/adogtame-care-ui/input/input';
import { Label } from '@/shared/adogtame-care-ui/label/label';

interface TextFieldProps extends InputProps {
    name: string;
    label: string;
    error?: string | undefined;
}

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
