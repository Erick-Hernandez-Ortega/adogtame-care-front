import { useRouter } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { getErrorMessage } from '@/shared/api/get-error-message';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface PetListErrorProps {
    errorCode: string;
}

export function PetListError({ errorCode }: PetListErrorProps): ReactElement {
    const router: ReturnType<typeof useRouter> = useRouter();

    return (
        <div
            role="alert"
            className="bg-card flex flex-col items-center gap-4 rounded-2xl border p-8"
        >
            <p className="text-destructive text-center text-sm">{getErrorMessage(errorCode)}</p>
            <Button variant="outline" size="sm" onClick={(): void => void router.invalidate()}>
                {m.retry()}
            </Button>
        </div>
    );
}
