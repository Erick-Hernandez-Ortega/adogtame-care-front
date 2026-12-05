import { z } from 'zod';

import type { ApiClient } from '@/shared/api/api-client';
import { ApiError } from '@/shared/api/api-error';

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

interface PetPage {
    items: PetSummary[];
    nextCursor: string | null;
}

const PAGE_SIZE: number = 100;

// Guards against a cursor that never ends.
const MAXIMUM_PAGES: number = 10;

const petPageSchema: z.ZodType<PetPage> = z.object({
    items: z.array(petSummarySchema),
    nextCursor: z.string().nullable(),
});

async function fetchEveryPet(client: ApiClient): Promise<PetSummary[]> {
    const pets: PetSummary[] = [];
    let cursor: string | null = null;

    for (let pageNumber: number = 0; pageNumber < MAXIMUM_PAGES; pageNumber += 1) {
        const page: PetPage = await client.request({
            path: '/pets',
            query: { limit: PAGE_SIZE, cursor: cursor ?? undefined },
            schema: petPageSchema,
        });

        pets.push(...page.items);
        cursor = page.nextCursor;

        if (cursor === null) {
            break;
        }
    }

    return pets;
}

/** Pets of the account that are not archived. Backend failures are returned as data. */
export async function fetchActivePets(client: ApiClient): Promise<PetListResult> {
    try {
        const pets: PetSummary[] = await fetchEveryPet(client);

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
