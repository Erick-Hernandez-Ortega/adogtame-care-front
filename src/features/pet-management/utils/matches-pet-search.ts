import type { PetSummary } from '../contracts/pet.contract';
import { getSpeciesLabel } from '../messages/get-species-label';

/** Lower case and without accents, so typing is forgiving. */
function simplify(text: string): string {
    return text
        .normalize('NFD')
        .replaceAll(/\p{Diacritic}/gu, '')
        .toLowerCase()
        .trim();
}

/** Whether every word typed appears in the name, breed or species of a pet. */
export function matchesPetSearch(pet: PetSummary, search: string): boolean {
    const described: string = simplify(
        `${pet.name} ${pet.breed.name} ${getSpeciesLabel(pet.species)}`,
    );

    return simplify(search)
        .split(/\s+/)
        .every((word: string): boolean => described.includes(word));
}
