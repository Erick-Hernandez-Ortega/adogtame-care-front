import type { PetRoutine, PetRoutines, RoutineProgress, TodayCare } from '../types/care-view.types';
import { isPending } from '../utils/is-pending';

// Sorts after every `HH:mm`.
const WITHOUT_TIME: string = '99:99';

/** Daily work first, then weekly; within each, by the earliest suggested time. */
function sortKey({ routine, span }: RoutineProgress): string {
    const earliest: string = [...routine.frequency.suggestedTimes].sort()[0] ?? WITHOUT_TIME;

    return `${span === 'day' ? 0 : 1} ${earliest} ${routine.title}`;
}

/** The routines of several pets that still have something to do. */
export function buildTodayCare(pets: PetRoutines[]): TodayCare {
    const pending: PetRoutine[] = pets
        .flatMap(({ petId, routines }: PetRoutines): PetRoutine[] =>
            routines
                .filter(isPending)
                .map((progress: RoutineProgress): PetRoutine => ({ petId, progress })),
        )
        .sort((first: PetRoutine, second: PetRoutine): number =>
            sortKey(first.progress).localeCompare(sortKey(second.progress)),
        );

    return {
        hasRoutines: pets.some(({ routines }: PetRoutines): boolean => routines.length > 0),
        pending,
    };
}
