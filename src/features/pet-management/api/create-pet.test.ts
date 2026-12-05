import { describe, expect, it, type Mock, vi } from 'vitest';

import { createApiClient } from '@/shared/api/api-client';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { SavedPet } from '../contracts/pet.contract';
import type { PetRegistration } from '../contracts/pet-requests.contract';
import { createPet } from './create-pet';

const REGISTRATION: PetRegistration = {
    name: 'Luna',
    species: 'DOG',
    breed: { name: 'Golden Retriever', kind: 'CUSTOM' },
    sex: 'FEMALE',
    birthInformation: { date: '2023-03-15', accuracy: 'EXACT' },
};

function send(response: Response): Promise<ApiResult<SavedPet>> {
    const fetchRequest: Mock<typeof fetch> = vi.fn<typeof fetch>().mockResolvedValue(response);

    return createPet(createApiClient({ baseUrl: 'http://api.test', fetchRequest }), REGISTRATION);
}

describe('createPet', (): void => {
    it('returns the registered name', async (): Promise<void> => {
        const result: ApiResult<SavedPet> = await send(
            Response.json({ id: '1', name: 'Luna' }, { status: 201 }),
        );

        expect(result).toEqual({ isSuccessful: true, data: { id: '1', name: 'Luna' } });
    });

    it('returns the backend code', async (): Promise<void> => {
        const result: ApiResult<SavedPet> = await send(
            Response.json({ code: 'INVALID_PET' }, { status: 422 }),
        );

        expect(result).toEqual({ isSuccessful: false, errorCode: 'INVALID_PET' });
    });
});
