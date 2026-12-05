import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { toAccessSearch } from '../mappers/to-return-path';

export function AccountCreatedNotice({
    returnPath,
}: {
    returnPath?: string | undefined;
}): ReactElement {
    return (
        <div className="flex flex-col gap-4">
            <output className="bg-success-soft rounded-xl px-4 py-3 text-center text-sm">
                {m.identity_account_created()}
            </output>
            <Link
                to="/login"
                search={toAccessSearch(returnPath)}
                className={buttonVariants({ size: 'lg' })}
            >
                {m.log_in()}
            </Link>
        </div>
    );
}
