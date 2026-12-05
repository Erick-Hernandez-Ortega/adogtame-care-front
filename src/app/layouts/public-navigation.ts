import { m } from '@/shared/i18n/paraglide/messages.js';

export interface NavigationLink {
    href: string;
    label: string;
}

export function getPublicNavigationLinks(): NavigationLink[] {
    return [
        { href: '/', label: m.navigation_home() },
        { href: '/#features', label: m.navigation_features() },
    ];
}
