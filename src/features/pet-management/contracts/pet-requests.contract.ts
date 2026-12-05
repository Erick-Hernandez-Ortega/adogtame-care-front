import type { PetSex, PetSpecies } from '../types/pet.types';
import type { BirthInformation, PetBreed } from './pet.contract';

/** Body of `POST /pets`. */
export interface PetRegistration {
    name: string;
    species: PetSpecies;
    breed: PetBreed;
    sex: PetSex;
    birthInformation: BirthInformation;
    color?: string;
    distinctiveMarks?: string;
    microchip?: string;
}

/** Body of `PATCH /pets/:petId`. `null` clears an optional text. */
export interface PetProfileUpdate
    extends Omit<PetRegistration, 'color' | 'distinctiveMarks' | 'microchip'> {
    color: string | null;
    distinctiveMarks: string | null;
    microchip: string | null;
}
