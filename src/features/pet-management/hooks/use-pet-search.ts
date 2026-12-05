import { useState } from 'react';

import type { PetSummary } from '../contracts/pet.contract';
import type { PetSearch } from '../types/pet-search.types';
import { matchesPetSearch } from '../utils/matches-pet-search';

/** Narrows the pets already loaded: the backend has no search. */
export function usePetSearch(pets: PetSummary[]): PetSearch {
    const [search, setSearch] = useState<string>('');
    const found: PetSummary[] = pets.filter((pet): boolean => matchesPetSearch(pet, search));

    return {
        search,
        setSearch,
        active: found.filter((pet): boolean => pet.status === 'ACTIVE'),
        archived: found.filter((pet): boolean => pet.status === 'ARCHIVED'),
    };
}
