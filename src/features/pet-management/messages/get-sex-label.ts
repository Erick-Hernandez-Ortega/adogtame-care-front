import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSex } from '../types/pet.types';

export function getSexLabel(sex: PetSex): string {
    if (sex === 'FEMALE') {
        return m.pet_sex_female();
    }

    return sex === 'MALE' ? m.pet_sex_male() : m.pet_sex_unknown_value();
}
