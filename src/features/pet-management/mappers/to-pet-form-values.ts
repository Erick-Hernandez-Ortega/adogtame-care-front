import type { PetDetail } from '../contracts/pet.contract';
import type { PetFormValues } from '../types/pet-form.types';

export function toPetFormValues(pet: PetDetail): PetFormValues {
    return {
        name: pet.name,
        species: pet.species,
        breed: pet.breed.name,
        sex: pet.sex,
        birthDate: pet.birthInformation.date,
        birthAccuracy: pet.birthInformation.accuracy,
        color: pet.color ?? '',
        distinctiveMarks: pet.distinctiveMarks ?? '',
        microchip: pet.microchip ?? '',
    };
}
