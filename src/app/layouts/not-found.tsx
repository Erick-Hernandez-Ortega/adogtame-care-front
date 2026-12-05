import type { ReactElement } from 'react';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { PawMark } from '@/shared/adogtame-care-ui/logo/paw-mark';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function NotFound(): ReactElement {
    return (
        <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
            <PawMark className="text-brand-light size-16" />
            <h1 className="text-2xl font-semibold">{m.not_found()}</h1>
            <a href="/" className={buttonVariants()}>
                {m.back_home()}
            </a>
        </main>
    );
}
