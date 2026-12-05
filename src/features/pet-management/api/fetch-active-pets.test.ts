import { describe, expect, it, type Mock, vi } from 'vitest';

import { type ApiClient, createApiClient } from '@/shared/api/api-client';

import type { PetSummary } from '../model/pet-summary';
import { fetchActivePets, type PetListResult } from './fetch-active-pets';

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

describe('fetchActivePets', (): void => {
    it('follows the cursor and leaves archived pets out', async (): Promise<void> => {
        const archived: PetSummary = buildPet({ id: '2', status: 'ARCHIVED' });
        const fetchRequest: Mock<typeof fetch> = vi
            .fn<typeof fetch>()
            .mockResolvedValueOnce(Response.json({ items: [archived], nextCursor: 'next' }))
            .mockResolvedValueOnce(Response.json({ items: [buildPet({})], nextCursor: null }));

        const result: PetListResult = await fetchActivePets(buildClient(fetchRequest));

        expect(result).toEqual({ isSuccessful: true, pets: [buildPet({})] });
        expect(fetchRequest.mock.calls[1]?.[0]).toBe('http://api.test/pets?limit=100&cursor=next');
    });

    it('returns the backend code', async (): Promise<void> => {
        const fetchRequest: Mock<typeof fetch> = vi
            .fn<typeof fetch>()
            .mockResolvedValue(Response.json({ code: 'UNAUTHENTICATED' }, { status: 401 }));

        const result: PetListResult = await fetchActivePets(buildClient(fetchRequest));

        expect(result).toEqual({ isSuccessful: false, errorCode: 'UNAUTHENTICATED' });
    });
});
