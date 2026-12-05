import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetSpecies } from '../types/pet.types';

export function getSpeciesLabel(species: PetSpecies): string {
    return species === 'DOG' ? m.pet_species_dog() : m.pet_species_cat();
}
