import { z } from 'zod';

import type { ApiClient } from '@/shared/api/api-client';
import { ApiError } from '@/shared/api/api-error';

import type { PetRegistration } from '../model/pet-registration';

export interface PetCreationSuccess {
    isSuccessful: true;
    name: string;
}

export interface PetCreationFailure {
    isSuccessful: false;
    errorCode: string;
}

export type PetCreationResult = PetCreationSuccess | PetCreationFailure;

const createdPetSchema: z.ZodType<{ name: string }> = z.object({ name: z.string() });

/** Registers a pet owned by the current account. Backend failures are returned as data. */
export async function createPet(
    client: ApiClient,
    registration: PetRegistration,
): Promise<PetCreationResult> {
    try {
        const pet: { name: string } = await client.request({
            path: '/pets',
            method: 'POST',
            body: registration,
            schema: createdPetSchema,
        });

        return { isSuccessful: true, name: pet.name };
    } catch (error: unknown) {
        if (error instanceof ApiError) {
            return { isSuccessful: false, errorCode: error.code };
        }

        throw error;
    }
}
