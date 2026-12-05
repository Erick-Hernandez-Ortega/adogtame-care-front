import type { PetSummary } from '../contracts/pet.contract';

export interface PetSearch {
    search: string;
    setSearch: (search: string) => void;
    /** The pets that match, by status. */
    active: PetSummary[];
    archived: PetSummary[];
}
