import type { ReactElement } from 'react';

interface FormErrorProps {
    message: string | null;
}

/** Problem of the whole form, announced as soon as it appears. */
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
