import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { useLogOut } from '../hooks/use-log-out';
import type { LogOut } from '../types/log-out.types';

export function LogOutButton(): ReactElement {
    const { isLoggingOut, handleLogOut }: LogOut = useLogOut();

    return (
        <Button variant="outline" size="sm" disabled={isLoggingOut} onClick={handleLogOut}>
            {m.log_out()}
        </Button>
    );
}
