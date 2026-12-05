import { describe, expect, it } from 'vitest';

import type { PetRoutine, RoutineProgress, TodayCare } from '../types/care-view.types';
import { buildTodayCare } from './build-today-care';

function progress(
    title: string,
    span: RoutineProgress['span'],
    suggestedTimes: string[],
    completed: number = 0,
): RoutineProgress {
    return {
        routine: {
            id: title,
            type: 'WALK',
            title,
            instructions: null,
            frequency: { period: 'DAILY', timesPerPeriod: 1, suggestedTimes, weekdays: [] },
            timezone: 'UTC',
        },
        span,
        current: { expected: 1, completed },
        recentDays: [],
    };
}

describe('buildTodayCare', (): void => {
    it('keeps what is left, daily before weekly and earlier times first', (): void => {
        const today: TodayCare = buildTodayCare([
            {
                petId: 'a',
                routines: [
                    progress('Weekly bath', 'week', ['07:00']),
                    progress('Evening walk', 'day', ['20:00']),
                    progress('Done', 'day', ['06:00'], 1),
                ],
            },
            {
                petId: 'b',
                routines: [
                    progress('Whenever', 'day', []),
                    progress('Breakfast', 'day', ['21:00', '08:00']),
                ],
            },
        ]);

        expect(today.pending.map((item: PetRoutine): string => item.progress.routine.id)).toEqual([
            'Breakfast',
            'Evening walk',
            'Whenever',
            'Weekly bath',
        ]);
        expect(today.pending[0]?.petId).toBe('b');
    });

    it('tells apart having nothing left from having no routines', (): void => {
        expect(buildTodayCare([{ petId: 'a', routines: [] }]).hasRoutines).toBe(false);
        expect(
            buildTodayCare([{ petId: 'a', routines: [progress('Done', 'day', [], 1)] }]),
        ).toEqual({ hasRoutines: true, pending: [] });
    });
});
