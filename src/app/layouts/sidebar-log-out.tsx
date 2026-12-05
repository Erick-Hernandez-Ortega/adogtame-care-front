import { LogOut as LogOutIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { useLogOut } from '@/features/identity/hooks/use-log-out';
import type { LogOut } from '@/features/identity/types/log-out.types';
import { Button } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function SidebarLogOut(): ReactElement {
    const { isLoggingOut, handleLogOut }: LogOut = useLogOut();

    return (
        <Button
            variant="ghost"
            className="hover:bg-sidebar-accent hover:text-sidebar-foreground w-full justify-start gap-3 px-3"
            disabled={isLoggingOut}
            onClick={handleLogOut}
        >
            <LogOutIcon aria-hidden="true" className="size-5" />
            {m.log_out()}
        </Button>
    );
}
