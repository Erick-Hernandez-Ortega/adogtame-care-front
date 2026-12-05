import { describe, expect, it, type Mock, vi } from 'vitest';

import { createApiClient } from '@/shared/api/api-client';
import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { PetMember } from '../types/pet-member.types';
import { fetchPetMembers } from './fetch-pet-members';

describe('fetchPetMembers', (): void => {
    it('marks the account of the session without exposing account ids', async (): Promise<void> => {
        const fetchRequest: Mock<typeof fetch> = vi.fn<typeof fetch>().mockResolvedValue(
            Response.json({
                items: [
                    { membershipId: 'm1', accountId: 'a1', role: 'OWNER', email: 'a@b.test' },
                    {
                        membershipId: 'm2',
                        accountId: 'a2',
                        role: 'COLLABORATOR',
                        email: 'c@d.test',
                    },
                ],
                nextCursor: null,
            }),
        );

        const result: ApiResult<PetMember[]> = await fetchPetMembers(
            createApiClient({ baseUrl: 'http://api.test', fetchRequest }),
            'pet-1',
            'a2',
        );

        expect(result).toEqual({
            isSuccessful: true,
            data: [
                { membershipId: 'm1', role: 'OWNER', email: 'a@b.test', isCurrentAccount: false },
                {
                    membershipId: 'm2',
                    role: 'COLLABORATOR',
                    email: 'c@d.test',
                    isCurrentAccount: true,
                },
            ],
        });
    });
});
