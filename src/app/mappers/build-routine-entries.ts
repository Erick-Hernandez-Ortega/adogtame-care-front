import type { RoutineEntry } from '@/app/types/agenda.types';
import type { RoutineReport } from '@/features/care/types/care-report.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { getLocalDate, getWeekStart } from '@/shared/date/shift-civil-date';

interface Counts {
    expected: number;
    completed: number;
}

type CountsOf = (report: RoutineReport) => Counts | undefined;

function sortKey({ times, title }: RoutineEntry): string {
    // Sorts after every `HH:mm`.
    return `${[...times].sort()[0] ?? '99:99'} ${title}`;
}

/** The routines for which something is found, by their earliest suggested time. */
function collect(groups: PetGroup<RoutineReport[]>[], countsOf: CountsOf): RoutineEntry[] {
    return groups
        .flatMap(({ pet, data }: PetGroup<RoutineReport[]>): RoutineEntry[] =>
            data.flatMap((report: RoutineReport): RoutineEntry[] => {
                const counts: Counts | undefined = countsOf(report);

                if (counts === undefined || counts.expected === 0) {
                    return [];
                }

                return [
                    {
                        key: report.routine.id,
                        petId: pet.id,
                        petName: pet.name,
                        title: report.routine.title,
                        times: report.routine.frequency.suggestedTimes,
                        expected: counts.expected,
                        completed: counts.completed,
                    },
                ];
            }),
        )
        .sort((first: RoutineEntry, second: RoutineEntry): number =>
            sortKey(first).localeCompare(sortKey(second)),
        );
}

/** Routines the backend expects on a day, leaving out days already over for them. */
export function buildDayRoutines(
    groups: PetGroup<RoutineReport[]>[],
    date: string,
    now: Date,
): RoutineEntry[] {
    return collect(groups, (report: RoutineReport): Counts | undefined =>
        date < getLocalDate(now, report.routine.timezone)
            ? undefined
            : report.days.find((day): boolean => day.localDay === date),
    );
}

/** Routines counted by week, in the week their time zone is in. */
export function buildWeekRoutines(groups: PetGroup<RoutineReport[]>[], now: Date): RoutineEntry[] {
    return collect(groups, (report: RoutineReport): Counts | undefined => {
        const weekStart: string = getWeekStart(getLocalDate(now, report.routine.timezone));

        return report.weeks.find((week): boolean => week.weekStart === weekStart);
    });
}
