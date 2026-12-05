import type { TodayCare } from '@/features/care/types/care-view.types';
import type { UpcomingVaccine } from '@/features/health/types/upcoming-vaccine.types';
import type { PetSummary } from '@/features/pet-management/contracts/pet.contract';
import type { ApiResult } from '@/shared/api/types/api-result.types';

export interface DashboardData {
    pets: ApiResult<PetSummary[]>;
    /** Absent when there is no active pet to ask about. */
    care: ApiResult<TodayCare> | null;
    /** Absent when there is no active pet to ask about. */
    vaccines: ApiResult<UpcomingVaccine[]> | null;
}
