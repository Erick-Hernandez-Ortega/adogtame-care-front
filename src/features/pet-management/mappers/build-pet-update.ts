import type { PetDetail } from '../contracts/pet.contract';
import type { PetProfileUpdate, PetRegistration } from '../contracts/pet-requests.contract';

export function buildPetUpdate(edited: PetRegistration, current: PetDetail): PetProfileUpdate {
    return {
        ...edited,
        // An untouched breed keeps its kind.
        breed: edited.breed.name === current.breed.name ? current.breed : edited.breed,
        color: edited.color ?? null,
        distinctiveMarks: edited.distinctiveMarks ?? null,
        microchip: edited.microchip ?? null,
    };
}
