import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { getPrivateNavigationLinks } from '@/app/layouts/private-navigation';
import { SidebarLogOut } from '@/app/layouts/sidebar-log-out';
import type { PrivateLink } from '@/app/types/navigation.types';
import { Logo } from '@/shared/adogtame-care-ui/logo/logo';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function AppSidebar(): ReactElement {
    return (
        <aside className="bg-sidebar text-sidebar-foreground sticky top-0 hidden h-svh w-60 shrink-0 flex-col gap-8 px-4 py-6 lg:flex">
            <Link to="/dashboard" className="rounded-lg px-2">
                <Logo markClassName="text-brand" />
            </Link>
            <nav aria-label={m.navigation_main()} className="flex flex-col gap-1">
                {getPrivateNavigationLinks().map(
                    ({ to, label, icon: Icon }: PrivateLink): ReactElement => (
                        <Link
                            key={to}
                            to={to}
                            className="hover:bg-sidebar-accent flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium"
                            activeProps={{ className: 'bg-sidebar-accent' }}
                        >
                            <Icon aria-hidden="true" className="size-5" />
                            {label}
                        </Link>
                    ),
                )}
            </nav>
            <div className="mt-auto">
                <SidebarLogOut />
            </div>
        </aside>
    );
}
