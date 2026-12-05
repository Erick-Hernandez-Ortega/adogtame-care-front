import { m } from '@/shared/i18n/paraglide/messages.js';

export interface PetTab {
    to: '/pets/$petId' | '/pets/$petId/health' | '/pets/$petId/care' | '/pets/$petId/members';
    label: string;
}

/** Only sections that exist. */
export function getPetTabs(): PetTab[] {
    return [
        { to: '/pets/$petId', label: m.pet_tab_profile() },
        { to: '/pets/$petId/health', label: m.pet_tab_health() },
        { to: '/pets/$petId/care', label: m.pet_tab_care() },
        { to: '/pets/$petId/members', label: m.pet_tab_members() },
    ];
}
