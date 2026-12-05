import type { ApiClient } from '@/shared/api/api-client';
import { ApiError } from '@/shared/api/api-error';
import { fetchAllPages } from '@/shared/api/fetch-all-pages';

import { type PetSummary, petSummarySchema } from '../model/pet-summary';

export interface PetListSuccess {
    isSuccessful: true;
    pets: PetSummary[];
}

export interface PetListFailure {
    isSuccessful: false;
    errorCode: string;
}

export type PetListResult = PetListSuccess | PetListFailure;

/** Pets of the account that are not archived. Backend failures are returned as data. */
export async function fetchActivePets(client: ApiClient): Promise<PetListResult> {
    try {
        const pets: PetSummary[] = await fetchAllPages(client, '/pets', petSummarySchema);

        return {
            isSuccessful: true,
            pets: pets.filter((pet: PetSummary): boolean => pet.status === 'ACTIVE'),
        };
    } catch (error: unknown) {
        if (error instanceof ApiError) {
            return { isSuccessful: false, errorCode: error.code };
        }

        throw error;
    }
}
