import type { NavigationLink } from '@/app/types/navigation.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function getPublicNavigationLinks(): NavigationLink[] {
    return [
        { href: '/', label: m.navigation_home() },
        { href: '/#features', label: m.navigation_features() },
    ];
}
