import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function AccountCreatedNotice(): ReactElement {
    return (
        <div className="flex flex-col gap-4">
            <output className="bg-success-soft rounded-xl px-4 py-3 text-center text-sm">
                {m.identity_account_created()}
            </output>
            <Link to="/login" className={buttonVariants({ size: 'lg' })}>
                {m.log_in()}
            </Link>
        </div>
    );
}
