import type { ReactElement, ReactNode } from 'react';

import { LocaleSwitcher } from '@/app/layouts/locale-switcher';
import { Wave } from '@/shared/adogtame-care-ui/wave/wave';

interface AuthLayoutProps {
    children: ReactNode;
}

/** Frame of the login and registration pages. */
export function AuthLayout({ children }: AuthLayoutProps): ReactElement {
    return (
        <div className="from-brand-soft bg-card flex min-h-svh flex-col bg-linear-to-b to-30%">
            <header className="flex justify-end px-6 py-4">
                <LocaleSwitcher />
            </header>
            <main className="flex flex-1 items-center justify-center px-6 py-6">{children}</main>
            <Wave className="fill-secondary" />
            <div aria-hidden="true" className="bg-secondary h-6" />
        </div>
    );
}
