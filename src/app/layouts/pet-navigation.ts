import { m } from '@/shared/i18n/paraglide/messages.js';

export interface PetTab {
    to: '/pets/$petId';
    label: string;
}

/** Only sections that exist. */
export function getPetTabs(): PetTab[] {
    return [{ to: '/pets/$petId', label: m.pet_tab_profile() }];
}
