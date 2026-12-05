import type { QueryClient } from '@tanstack/react-query';

import { ensureLoaded } from '@/app/guards/ensure-loaded';
import type { DashboardData } from '@/app/types/dashboard.types';
import { fetchTodayCare } from '@/features/care/api/fetch-today-care';
import { careOverviewQuery } from '@/features/care/queries/care-overview.query';
import type { RoutineProgress, TodayCare } from '@/features/care/types/care-view.types';
import { fetchUpcomingVaccines } from '@/features/health/api/fetch-upcoming-vaccines';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import { healthRecordsQuery } from '@/features/health/queries/health-records.query';
import type { UpcomingVaccine } from '@/features/health/types/upcoming-vaccine.types';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import { petsQuery } from '@/features/pet-management/queries/pets.query';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { loadQuery } from '@/shared/query/load-query';
import type { LoaderCause } from '@/shared/query/types/query.types';

/** The pets of the account, and what is due for the active ones, pet by pet. */
export async function loadDashboard(
    queryClient: QueryClient,
    cause: LoaderCause,
): Promise<DashboardData> {
    const pets: ApiResult<PetSummary[]> = ensureLoaded(
        await loadQuery(queryClient, petsQuery(), cause),
    );
    const petIds: string[] = pets.isSuccessful
        ? pets.data
              .filter((pet: PetSummary): boolean => pet.status === 'ACTIVE')
              .map((pet: PetSummary): string => pet.id)
        : [];

    if (petIds.length === 0) {
        return { pets, care: null, vaccines: null };
    }

    const [care, vaccines]: [ApiResult<TodayCare>, ApiResult<UpcomingVaccine[]>] =
        await Promise.all([
            fetchTodayCare(
                petIds,
                (petId: string): Promise<ApiResult<RoutineProgress[]>> =>
                    loadQuery(queryClient, careOverviewQuery(petId), cause),
            ),
            fetchUpcomingVaccines(
                petIds,
                (petId: string): Promise<ApiResult<HealthRecord[]>> =>
                    loadQuery(
                        queryClient,
                        healthRecordsQuery({ petId, kind: 'vaccinations' }),
                        cause,
                    ),
                getCurrentUtcDate(),
            ),
        ]);

    return { pets, care: ensureLoaded(care), vaccines: ensureLoaded(vaccines) };
}
