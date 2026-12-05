import type { ReactElement } from 'react';

interface FieldErrorProps {
    id: string;
    message: string | undefined;
}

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
