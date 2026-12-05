import type { QueryClient } from '@tanstack/react-query';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import { petsQuery } from '@/features/pet-management/queries/pets.query';
import { fetchForEachPet } from '@/shared/api/fetch-for-each-pet';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import type { PetResult } from '@/shared/api/types/pet-result.types';
import { loadQuery } from '@/shared/query/load-query';
import type { ApiQuery } from '@/shared/query/types/query.types';

/** The same thing about every active pet: the backend has no view across pets. */
export async function loadForActivePets<Data>(
    queryClient: QueryClient,
    isReload: boolean,
    buildQuery: (petId: string) => ApiQuery<Data>,
): Promise<ApiResult<PetGroup<Data>[]>> {
    const pets: ApiResult<PetSummary[]> = ensureLoaded(
        await loadQuery(queryClient, petsQuery(), isReload),
    );

    if (!pets.isSuccessful) {
        return pets;
    }

    const active: PetSummary[] = pets.data.filter((pet): boolean => pet.status === 'ACTIVE');
    const results: ApiResult<PetResult<Data>[]> = ensureLoaded(
        await fetchForEachPet(
            active.map((pet: PetSummary): string => pet.id),
            (petId: string): Promise<ApiResult<Data>> =>
                loadQuery(queryClient, buildQuery(petId), isReload),
        ),
    );

    if (!results.isSuccessful) {
        return results;
    }

    return {
        isSuccessful: true,
        data: active.flatMap(({ id, name }: PetSummary): PetGroup<Data>[] =>
            results.data
                .filter((result: PetResult<Data>): boolean => result.petId === id)
                .map(({ data }: PetResult<Data>): PetGroup<Data> => ({ pet: { id, name }, data })),
        ),
    };
}
