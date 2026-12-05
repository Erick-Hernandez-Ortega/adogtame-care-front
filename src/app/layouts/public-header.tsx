import type { ReactElement } from 'react';

import { AccountActions } from '@/app/layouts/account-actions';
import { LocaleSwitcher } from '@/app/layouts/locale-switcher';
import { MobileMenu } from '@/app/layouts/mobile-menu';
import { getPublicNavigationLinks } from '@/app/layouts/public-navigation';
import type { NavigationLink } from '@/app/types/navigation.types';
import { Logo } from '@/shared/adogtame-care-ui/logo/logo';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface PublicHeaderProps {
    isAuthenticated: boolean;
}

export function PublicHeader({ isAuthenticated }: PublicHeaderProps): ReactElement {
    return (
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
            <a href="/" className="rounded-lg">
                <Logo />
            </a>
            <nav aria-label={m.navigation_main()} className="hidden gap-8 font-medium lg:flex">
                {getPublicNavigationLinks().map(
                    (link: NavigationLink): ReactElement => (
                        <a key={link.href} href={link.href} className="hover:text-primary text-sm">
                            {link.label}
                        </a>
                    ),
                )}
            </nav>
            <div className="hidden items-center gap-3 lg:flex">
                <LocaleSwitcher />
                <AccountActions isAuthenticated={isAuthenticated} />
            </div>
            <MobileMenu isAuthenticated={isAuthenticated} />
        </header>
    );
}
