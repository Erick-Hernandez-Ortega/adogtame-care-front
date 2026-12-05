import { House } from 'lucide-react';

import type { PrivateLink } from '@/app/types/navigation.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

/** Only sections that exist. Add each one when its pages are built. */
export function getPrivateNavigationLinks(): PrivateLink[] {
    return [{ to: '/dashboard', label: m.navigation_home(), icon: House }];
}
