import { z } from 'zod';

import {
    DISTINCTIVE_MARKS_MAXIMUM_LENGTH,
    PET_TEXT_MAXIMUM_LENGTH,
} from '../constants/pet.constants';
import type { PetRegistration } from '../contracts/pet-requests.contract';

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
