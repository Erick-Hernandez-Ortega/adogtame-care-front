import type { PetFormValues } from './parse-pet-form';
import type { PetDetail } from './pet-detail';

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
