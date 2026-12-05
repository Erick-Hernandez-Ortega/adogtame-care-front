import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { LocaleSwitcher } from '@/app/layouts/locale-switcher';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function AppHeader(): ReactElement {
    return (
        <header className="flex items-center justify-between border-b px-2 py-1">
            <nav className="flex gap-4 text-lg">
                <Link to="/">{m.navigation_home()}</Link>
            </nav>
            <LocaleSwitcher />
        </header>
    );
}
