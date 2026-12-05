import { Menu } from 'lucide-react';
import type { ReactElement } from 'react';

import { getPublicNavigationLinks, type NavigationLink } from '@/app/layouts/public-navigation';
import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { DropdownMenu } from '@/shared/adogtame-care-ui/dropdown-menu/dropdown-menu';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function MobileMenu(): ReactElement {
    const links: NavigationLink[] = [
        ...getPublicNavigationLinks(),
        { href: '/login', label: m.log_in() },
        { href: '/register', label: m.sign_up() },
    ];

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
                {links.map(
                    (link: NavigationLink): ReactElement => (
                        <DropdownMenu.Item key={link.href} render={<a href={link.href} />}>
                            {link.label}
                        </DropdownMenu.Item>
                    ),
                )}
            </DropdownMenu.Content>
        </DropdownMenu>
    );
}
