import type { ReactElement } from 'react';

/** Props of `FieldError`. */
export interface FieldErrorProps {
    /** Id referenced by the `aria-describedby` of the field. */
    id: string;
    /** Translated problem. Nothing is rendered when `undefined`. */
    message: string | undefined;
}

/**
 * Problem of one form field.
 *
 * @example
 * <FieldError id="email-error" message={errors.email} />
 */
export function FieldError({ id, message }: FieldErrorProps): ReactElement | null {
    if (message === undefined) {
        return null;
    }

    return (
        <p id={id} className="text-destructive text-sm">
            {message}
        </p>
    );
}
