import { Link } from '@tanstack/react-router';
import type { ReactElement, ReactNode } from 'react';

import { AppSidebar } from '@/app/layouts/app-sidebar';
import { LocaleSwitcher } from '@/app/layouts/locale-switcher';
import { PrivateMobileMenu } from '@/app/layouts/private-mobile-menu';
import { Logo } from '@/shared/adogtame-care-ui/logo/logo';

interface PrivateLayoutProps {
    children: ReactNode;
}

/** Frame of the pages that need a session. */
export function PrivateLayout({ children }: PrivateLayoutProps): ReactElement {
    return (
        <div className="bg-background flex min-h-svh">
            <AppSidebar />
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="bg-card flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-8 lg:justify-end">
                    <Link to="/dashboard" className="rounded-lg lg:hidden">
                        <Logo />
                    </Link>
                    <div className="flex items-center gap-1">
                        <LocaleSwitcher />
                        <div className="lg:hidden">
                            <PrivateMobileMenu />
                        </div>
                    </div>
                </header>
                <main className="w-full max-w-6xl px-4 py-8 sm:px-8">{children}</main>
            </div>
        </div>
    );
}
