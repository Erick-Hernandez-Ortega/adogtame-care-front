import { describe, expect, it } from 'vitest';

import type { ApiResult } from '@/shared/api/types/api-result.types';

import type { RoutineProgress } from '../types/care-view.types';
import { fetchTodayCare } from './fetch-today-care';

type Loader = (petId: string) => Promise<ApiResult<RoutineProgress[]>>;

function buildLoader(failures: Record<string, string>): Loader {
    return async (petId: string): Promise<ApiResult<RoutineProgress[]>> => {
        const errorCode: string | undefined = failures[petId];

        return errorCode === undefined
            ? { isSuccessful: true, data: [] }
            : { isSuccessful: false, errorCode };
    };
}

describe('fetchTodayCare', (): void => {
    it('leaves out a pet that is no longer accessible', async (): Promise<void> => {
        const load: Loader = buildLoader({ gone: 'PET_NOT_FOUND' });

        await expect(fetchTodayCare(['gone', 'mine'], load)).resolves.toEqual({
            isSuccessful: true,
            data: { hasRoutines: false, pending: [] },
        });
    });

    it('fails instead of showing a partial list', async (): Promise<void> => {
        const load: Loader = buildLoader({ busy: 'RATE_LIMIT_EXCEEDED' });

        await expect(fetchTodayCare(['mine', 'busy'], load)).resolves.toEqual({
            isSuccessful: false,
            errorCode: 'RATE_LIMIT_EXCEEDED',
        });
    });
});
