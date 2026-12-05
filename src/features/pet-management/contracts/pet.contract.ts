import type { BirthDateAccuracy, PetRole, PetSex, PetSpecies, PetStatus } from '../types/pet.types';

export interface PetBreed {
    name: string;
    kind: 'KNOWN' | 'CUSTOM';
}

export interface BirthInformation {
    date: string;
    accuracy: BirthDateAccuracy;
}

/** A pet as listed by `GET /pets`. */
export interface PetSummary {
    id: string;
    name: string;
    species: PetSpecies;
    breed: PetBreed;
    sex: PetSex;
    role: PetRole;
    status: PetStatus;
}

/** A pet as returned by `GET /pets/:petId`. */
export interface PetDetail extends PetSummary {
    birthInformation: BirthInformation;
    color: string | null;
    distinctiveMarks: string | null;
    microchip: string | null;
}

export interface SavedPet {
    id: string;
    name: string;
}
