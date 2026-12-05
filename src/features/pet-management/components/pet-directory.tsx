import type { ReactElement } from 'react';

import type { PetSummary } from '../contracts/pet.contract';
import { usePetSearch } from '../hooks/use-pet-search';
import type { PetSearch } from '../types/pet-search.types';
import { PetSearchField } from './pet-search-field';
import { PetsByStatus } from './pets-by-status';

/** The pets, with a search once there is more than one to tell apart. */
export function PetDirectory({ pets }: { pets: PetSummary[] }): ReactElement {
    const { search, setSearch, active, archived }: PetSearch = usePetSearch(pets);

    return (
        <>
            {pets.length > 1 && <PetSearchField value={search} onSearch={setSearch} />}
            <PetsByStatus active={active} archived={archived} isSearching={search.trim() !== ''} />
        </>
    );
}
