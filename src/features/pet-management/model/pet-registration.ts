import { z } from 'zod';

import type { PetBreed, PetSex, PetSpecies } from './pet-summary';

export type BirthDateAccuracy = 'EXACT' | 'APPROXIMATE';

export interface BirthInformation {
    date: string;
    accuracy: BirthDateAccuracy;
}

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

export const PET_TEXT_MAXIMUM_LENGTH: number = 255;

export const DISTINCTIVE_MARKS_MAXIMUM_LENGTH: number = 2000;

// The backend limits the raw input to twice the maximum number of characters.
export function boundedText(maximum: number): z.ZodString {
    return z.string().max(maximum * 2);
}

export const petProfileShape = {
    name: boundedText(PET_TEXT_MAXIMUM_LENGTH),
    species: z.enum(['DOG', 'CAT']),
    breed: z.strictObject({
        name: boundedText(PET_TEXT_MAXIMUM_LENGTH),
        kind: z.enum(['KNOWN', 'CUSTOM']),
    }),
    sex: z.enum(['MALE', 'FEMALE', 'UNKNOWN']),
    birthInformation: z.strictObject({
        date: z.iso.date(),
        accuracy: z.enum(['EXACT', 'APPROXIMATE']),
    }),
};

export const petRegistrationSchema: z.ZodType<PetRegistration> = z.strictObject({
    ...petProfileShape,
    color: boundedText(PET_TEXT_MAXIMUM_LENGTH).optional(),
    distinctiveMarks: boundedText(DISTINCTIVE_MARKS_MAXIMUM_LENGTH).optional(),
    microchip: boundedText(PET_TEXT_MAXIMUM_LENGTH).optional(),
});
