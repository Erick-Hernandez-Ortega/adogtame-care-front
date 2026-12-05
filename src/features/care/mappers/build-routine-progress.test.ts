import { describe, expect, it } from 'vitest';

import type { CareRoutine } from '../contracts/care-routine.contract';
import type { RoutineProgress } from '../types/care-view.types';
import { isPending } from '../utils/is-pending';
import { buildRoutineProgress } from './build-routine-progress';

const NOW: Date = new Date('2026-12-05T03:00:00Z');

function routine(
    weekdays: CareRoutine['frequency']['weekdays'],
    period: 'DAILY' | 'WEEKLY',
): CareRoutine {
    return {
        id: 'r1',
        type: 'WALK',
        title: 'Walk',
        instructions: null,
        frequency: { period, timesPerPeriod: 2, suggestedTimes: [], weekdays },
        timezone: 'America/Mexico_City',
    };
}

describe('buildRoutineProgress', (): void => {
    it("counts the day of the routine's time zone and ignores later days", (): void => {
        const progress: RoutineProgress = buildRoutineProgress(
            routine([], 'DAILY'),
            {
                routineId: 'r1',
                days: [
                    { localDay: '2026-12-04', expected: 2, completed: 1 },
                    { localDay: '2026-12-05', expected: 2, completed: 0 },
                ],
                weeks: [],
            },
            NOW,
        );

        expect(progress.current).toEqual({ expected: 2, completed: 1 });
        expect(progress.recentDays).toHaveLength(1);
        expect(isPending(progress)).toBe(true);
    });

    it('counts the week of routines without fixed days', (): void => {
        const progress: RoutineProgress = buildRoutineProgress(
            routine([], 'WEEKLY'),
            {
                routineId: 'r1',
                days: [],
                weeks: [{ weekStart: '2026-11-30', expected: 2, completed: 2 }],
            },
            NOW,
        );

        expect(progress.span).toBe('week');
        expect(isPending(progress)).toBe(false);
    });
});
