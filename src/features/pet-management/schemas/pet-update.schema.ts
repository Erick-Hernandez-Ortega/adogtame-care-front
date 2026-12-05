import { z } from 'zod';

import {
    DISTINCTIVE_MARKS_MAXIMUM_LENGTH,
    PET_TEXT_MAXIMUM_LENGTH,
} from '../constants/pet.constants';
import type { PetUpdateRequest } from '../contracts/pet-inputs.contract';
import { petIdSchema } from './pet-id.schema';
import { boundedText, petProfileShape } from './pet-registration.schema';

export const petUpdateRequestSchema: z.ZodType<PetUpdateRequest> = z.strictObject({
    petId: petIdSchema,
    profile: z.strictObject({
        ...petProfileShape,
        color: boundedText(PET_TEXT_MAXIMUM_LENGTH).nullable(),
        distinctiveMarks: boundedText(DISTINCTIVE_MARKS_MAXIMUM_LENGTH).nullable(),
        microchip: boundedText(PET_TEXT_MAXIMUM_LENGTH).nullable(),
    }),
});
