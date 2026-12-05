import type { ReactElement, ReactNode } from 'react';

import { PublicFooter } from '@/app/layouts/public-footer';
import { PublicHeader } from '@/app/layouts/public-header';

interface PublicLayoutProps {
    isAuthenticated: boolean;
    children: ReactNode;
}

/** Frame of the pages that do not need a session. */
export function PublicLayout({ isAuthenticated, children }: PublicLayoutProps): ReactElement {
    return (
        <div id="home" className="from-brand-soft flex min-h-svh flex-col bg-linear-to-b to-45%">
            <PublicHeader isAuthenticated={isAuthenticated} />
            <main className="flex-1">{children}</main>
            <PublicFooter />
        </div>
    );
}
