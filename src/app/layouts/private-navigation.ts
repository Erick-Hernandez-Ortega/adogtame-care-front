import { Calendar, ClipboardCheck, Heart, House, PawPrint } from 'lucide-react';

import type { PrivateLink } from '@/app/types/navigation.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

/** Only sections that exist. Add each one when its pages are built. */
export function getPrivateNavigationLinks(): PrivateLink[] {
    return [
        { to: '/dashboard', label: m.navigation_home(), icon: House },
        { to: '/pets', label: m.navigation_pets(), icon: PawPrint },
        { to: '/health', label: m.navigation_health(), icon: Heart },
        { to: '/care', label: m.navigation_care(), icon: ClipboardCheck },
        { to: '/calendar', label: m.navigation_calendar(), icon: Calendar },
    ];
}
