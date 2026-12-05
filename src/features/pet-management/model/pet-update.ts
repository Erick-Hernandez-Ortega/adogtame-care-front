import { z } from 'zod';

import type { PetDetail } from './pet-detail';
import { petIdSchema } from './pet-id';
import {
    boundedText,
    DISTINCTIVE_MARKS_MAXIMUM_LENGTH,
    PET_TEXT_MAXIMUM_LENGTH,
    type PetRegistration,
    petProfileShape,
} from './pet-registration';

/** Body of `PATCH /pets/:petId`. `null` clears an optional text. */
export interface PetProfileUpdate
    extends Omit<PetRegistration, 'color' | 'distinctiveMarks' | 'microchip'> {
    color: string | null;
    distinctiveMarks: string | null;
    microchip: string | null;
}

export interface PetUpdateRequest {
    petId: string;
    profile: PetProfileUpdate;
}

export const petUpdateRequestSchema: z.ZodType<PetUpdateRequest> = z.strictObject({
    petId: petIdSchema,
    profile: z.strictObject({
        ...petProfileShape,
        color: boundedText(PET_TEXT_MAXIMUM_LENGTH).nullable(),
        distinctiveMarks: boundedText(DISTINCTIVE_MARKS_MAXIMUM_LENGTH).nullable(),
        microchip: boundedText(PET_TEXT_MAXIMUM_LENGTH).nullable(),
    }),
});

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
