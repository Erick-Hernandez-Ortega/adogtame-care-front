import type { QueryClient } from '@tanstack/react-query';

import { AGENDA_DAYS } from '@/app/constants/agenda.constants';
import { loadForActivePets } from '@/app/loaders/load-for-active-pets';
import { buildAgenda } from '@/app/mappers/build-agenda';
import type { CalendarData } from '@/app/types/agenda.types';
import { careReportQuery } from '@/features/care/queries/care-report.query';
import type { RoutineReport } from '@/features/care/types/care-report.types';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import { healthRecordsQuery } from '@/features/health/queries/health-records.query';
import type { HealthKindId } from '@/features/health/types/record-kind.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { shiftCivilDate } from '@/shared/date/shift-civil-date';
import type { ApiQuery } from '@/shared/query/types/query.types';

type Groups<Data> = ApiResult<PetGroup<Data>[]>;

export async function loadCalendar(
    queryClient: QueryClient,
    isReload: boolean,
): Promise<ApiResult<CalendarData>> {
    const now: Date = new Date();
    const utcToday: string = now.toISOString().slice(0, 10);
    // A day on each side: today in a time zone may differ from today in UTC.
    const period: { from: string; to: string } = {
        from: shiftCivilDate(utcToday, -1),
        to: shiftCivilDate(utcToday, AGENDA_DAYS),
    };
    const loadHealth = (kind: HealthKindId): Promise<Groups<HealthRecord[]>> =>
        loadForActivePets(
            queryClient,
            isReload,
            (petId: string): ApiQuery<HealthRecord[]> => healthRecordsQuery({ petId, kind }),
        );
    const [care, vaccinations, medications]: [
        Groups<RoutineReport[]>,
        Groups<HealthRecord[]>,
        Groups<HealthRecord[]>,
    ] = await Promise.all([
        loadForActivePets(
            queryClient,
            isReload,
            (petId: string): ApiQuery<RoutineReport[]> => careReportQuery({ petId, ...period }),
        ),
        loadHealth('vaccinations'),
        loadHealth('medications'),
    ]);

    if (!care.isSuccessful) {
        return care;
    }

    if (!vaccinations.isSuccessful) {
        return vaccinations;
    }

    if (!medications.isSuccessful) {
        return medications;
    }

    return {
        isSuccessful: true,
        data: {
            hasPets: care.data.length > 0,
            agenda: buildAgenda(
                { care: care.data, vaccinations: vaccinations.data, medications: medications.data },
                now,
            ),
        },
    };
}
