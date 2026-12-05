import { House, type LucideIcon } from 'lucide-react';

import { m } from '@/shared/i18n/paraglide/messages.js';

export interface PrivateLink {
    to: '/dashboard';
    label: string;
    icon: LucideIcon;
}

/** Only sections that exist. Add each one when its pages are built. */
export function getPrivateNavigationLinks(): PrivateLink[] {
    return [{ to: '/dashboard', label: m.navigation_home(), icon: House }];
}
