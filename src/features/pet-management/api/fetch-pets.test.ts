import { describe, expect, it, type Mock, vi } from 'vitest';

import { createApiClient } from '@/shared/api/api-client';
import type { ApiClient } from '@/shared/api/types/api-client.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetSummary } from '../contracts/pet.contract';
import { fetchPets } from './fetch-pets';

function buildPet(overrides: Partial<PetSummary>): PetSummary {
    return {
        id: '1',
        name: 'Luna',
        species: 'DOG',
        breed: { name: 'Golden Retriever', kind: 'KNOWN' },
        sex: 'FEMALE',
        role: 'OWNER',
        status: 'ACTIVE',
        ...overrides,
    };
}

function buildClient(fetchRequest: typeof fetch): ApiClient {
    return createApiClient({ baseUrl: 'http://api.test', fetchRequest });
}

describe('fetchPets', (): void => {
    it('follows the cursor and keeps archived pets', async (): Promise<void> => {
        const archived: PetSummary = buildPet({ id: '2', status: 'ARCHIVED' });
        const fetchRequest: Mock<typeof fetch> = vi
            .fn<typeof fetch>()
            .mockResolvedValueOnce(Response.json({ items: [archived], nextCursor: 'next' }))
            .mockResolvedValueOnce(Response.json({ items: [buildPet({})], nextCursor: null }));

        const result: ApiResult<PetSummary[]> = await fetchPets(buildClient(fetchRequest));

        expect(result).toEqual({ isSuccessful: true, data: [archived, buildPet({})] });
        expect(fetchRequest.mock.calls[1]?.[0]).toBe('http://api.test/pets?limit=100&cursor=next');
    });

    it('returns the backend code', async (): Promise<void> => {
        const fetchRequest: Mock<typeof fetch> = vi
            .fn<typeof fetch>()
            .mockResolvedValue(Response.json({ code: 'UNAUTHENTICATED' }, { status: 401 }));

        const result: ApiResult<PetSummary[]> = await fetchPets(buildClient(fetchRequest));

        expect(result).toEqual({ isSuccessful: false, errorCode: 'UNAUTHENTICATED' });
    });
});
