import { Link } from '@tanstack/react-router';
import { Menu } from 'lucide-react';
import type { ReactElement } from 'react';

import { getPrivateNavigationLinks } from '@/app/layouts/private-navigation';
import type { PrivateLink } from '@/app/types/navigation.types';
import { useLogOut } from '@/features/identity/hooks/use-log-out';
import type { LogOut } from '@/features/identity/types/log-out.types';
import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { DropdownMenu } from '@/shared/adogtame-care-ui/dropdown-menu/dropdown-menu';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function PrivateMobileMenu(): ReactElement {
    const { isLoggingOut, handleLogOut }: LogOut = useLogOut();

    return (
        <DropdownMenu>
            <DropdownMenu.Trigger
                aria-label={m.navigation_menu()}
                className={buttonVariants({ variant: 'ghost', size: 'icon' })}
            >
                <Menu aria-hidden="true" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="end">
                {getPrivateNavigationLinks().map(
                    (link: PrivateLink): ReactElement => (
                        <DropdownMenu.Item key={link.to} render={<Link to={link.to} />}>
                            {link.label}
                        </DropdownMenu.Item>
                    ),
                )}
                <DropdownMenu.Item disabled={isLoggingOut} onClick={handleLogOut}>
                    {m.log_out()}
                </DropdownMenu.Item>
            </DropdownMenu.Content>
        </DropdownMenu>
    );
}
