import { Link } from '@tanstack/react-router';
import { Menu } from 'lucide-react';
import type { ReactElement } from 'react';

import { getPublicNavigationLinks } from '@/app/layouts/public-navigation';
import type { NavigationLink } from '@/app/types/navigation.types';
import { useLogOut } from '@/features/identity/hooks/use-log-out';
import type { LogOut } from '@/features/identity/types/log-out.types';
import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { DropdownMenu } from '@/shared/adogtame-care-ui/dropdown-menu/dropdown-menu';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface MobileMenuProps {
    isAuthenticated: boolean;
}

export function MobileMenu({ isAuthenticated }: MobileMenuProps): ReactElement {
    const { isLoggingOut, handleLogOut }: LogOut = useLogOut();

    return (
        <DropdownMenu>
            <DropdownMenu.Trigger
                aria-label={m.navigation_menu()}
                className={buttonVariants({
                    variant: 'ghost',
                    size: 'icon',
                    className: 'lg:hidden',
                })}
            >
                <Menu aria-hidden="true" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="end">
                {getPublicNavigationLinks().map(
                    (link: NavigationLink): ReactElement => (
                        <DropdownMenu.Item key={link.href} render={<a href={link.href} />}>
                            {link.label}
                        </DropdownMenu.Item>
                    ),
                )}
                {isAuthenticated ? (
                    <>
                        <DropdownMenu.Item render={<Link to="/dashboard" />}>
                            {m.navigation_dashboard()}
                        </DropdownMenu.Item>
                        <DropdownMenu.Item disabled={isLoggingOut} onClick={handleLogOut}>
                            {m.log_out()}
                        </DropdownMenu.Item>
                    </>
                ) : (
                    <>
                        <DropdownMenu.Item render={<Link to="/login" />}>
                            {m.log_in()}
                        </DropdownMenu.Item>
                        <DropdownMenu.Item render={<Link to="/register" />}>
                            {m.sign_up()}
                        </DropdownMenu.Item>
                    </>
                )}
            </DropdownMenu.Content>
        </DropdownMenu>
    );
}
