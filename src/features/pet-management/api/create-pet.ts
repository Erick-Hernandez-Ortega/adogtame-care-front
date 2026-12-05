import { z } from 'zod';

import type { ApiClient } from '@/shared/api/api-client';
import { type ApiResult, toApiResult } from '@/shared/api/api-result';

import type { PetRegistration } from '../model/pet-registration';

export interface SavedPet {
    id: string;
    name: string;
}

const savedPetSchema: z.ZodType<SavedPet> = z.object({ id: z.string(), name: z.string() });

/** Registers a pet owned by the current account. */
export function createPet(
    client: ApiClient,
    registration: PetRegistration,
): Promise<ApiResult<SavedPet>> {
    return toApiResult(
        (): Promise<SavedPet> =>
            client.request({
                path: '/pets',
                method: 'POST',
                body: registration,
                schema: savedPetSchema,
            }),
    );
}
