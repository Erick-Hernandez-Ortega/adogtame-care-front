import { AGENDA_DAYS, AGENDA_HORIZON_DAYS } from '@/app/constants/agenda.constants';
import type { Agenda, AgendaDay, AgendaSources, DatedEntry } from '@/app/types/agenda.types';
import type { RoutineReport } from '@/features/care/types/care-report.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { getLocalDate, shiftCivilDate } from '@/shared/date/shift-civil-date';

import { buildDatedEntries } from './build-dated-entries';
import { buildDayRoutines, buildWeekRoutines } from './build-routine-entries';

/** Today where the routines are: the earliest of their time zones, or UTC without any. */
function getToday(care: PetGroup<RoutineReport[]>[], now: Date): string {
    const locals: string[] = care.flatMap(({ data }: PetGroup<RoutineReport[]>): string[] =>
        data.map((report): string => getLocalDate(now, report.routine.timezone)),
    );

    return locals.sort()[0] ?? now.toISOString().slice(0, 10);
}

export function buildAgenda(sources: AgendaSources, now: Date): Agenda {
    const today: string = getToday(sources.care, now);
    const last: string = shiftCivilDate(today, AGENDA_DAYS - 1);
    const dated: DatedEntry[] = buildDatedEntries(
        sources,
        today,
        shiftCivilDate(today, AGENDA_HORIZON_DAYS),
    );

    return {
        overdue: dated.filter((entry: DatedEntry): boolean => entry.date < today),
        days: Array.from({ length: AGENDA_DAYS }, (_: unknown, index: number): AgendaDay => {
            const date: string = shiftCivilDate(today, index);

            return {
                date,
                dated: dated.filter((entry: DatedEntry): boolean => entry.date === date),
                routines: buildDayRoutines(sources.care, date, now),
            };
        }),
        weekly: buildWeekRoutines(sources.care, now),
        later: dated.filter((entry: DatedEntry): boolean => entry.date > last),
    };
}
