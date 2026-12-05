import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { LogOutButton } from '@/features/identity/components/log-out-button';
import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface AccountActionsProps {
    isAuthenticated: boolean;
}

export function AccountActions({ isAuthenticated }: AccountActionsProps): ReactElement {
    if (isAuthenticated) {
        return (
            <>
                <LogOutButton />
                <Link to="/dashboard" className={buttonVariants({ size: 'sm' })}>
                    {m.navigation_dashboard()}
                </Link>
            </>
        );
    }

    return (
        <>
            <Link to="/login" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                {m.log_in()}
            </Link>
            <Link to="/register" className={buttonVariants({ size: 'sm' })}>
                {m.sign_up()}
            </Link>
        </>
    );
}
