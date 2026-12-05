import type { ReactElement } from 'react';

/** Props of `FormError`. */
export interface FormErrorProps {
    /** Translated problem. Nothing is rendered when `null`. */
    message: string | null;
}

/**
 * Problem of a whole form, announced as soon as it appears.
 *
 * @example
 * <FormError message={errorMessage} />
 */
export function FormError({ message }: FormErrorProps): ReactElement | null {
    if (message === null) {
        return null;
    }

    return (
        <p role="alert" className="bg-destructive/10 text-destructive rounded-xl px-4 py-3 text-sm">
            {message}
        </p>
    );
}
