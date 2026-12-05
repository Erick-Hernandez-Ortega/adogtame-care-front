import { describe, expect, it } from 'vitest';

import type { CareRoutine } from '../contracts/care-routine.contract';
import type { RoutineReport } from '../types/care-report.types';
import { buildCareReport } from './build-care-report';

const ROUTINE: CareRoutine = {
    id: 'r1',
    type: 'WALK',
    title: 'Walk',
    instructions: null,
    frequency: { period: 'DAILY', timesPerPeriod: 1, suggestedTimes: [], weekdays: [] },
    timezone: 'UTC',
};

describe('buildCareReport', (): void => {
    it('adds up the days without letting one make up for another', (): void => {
        const [report]: RoutineReport[] = buildCareReport(
            [ROUTINE],
            [
                {
                    routineId: 'r1',
                    days: [
                        { localDay: '2026-12-01', expected: 1, completed: 2, missed: 0 },
                        { localDay: '2026-12-02', expected: 1, completed: 0, missed: 1 },
                    ],
                    weeks: [],
                },
            ],
        );

        expect(report?.totals).toEqual({ expected: 2, completed: 2, missed: 1 });
    });

    it('keeps a routine without anything in the period', (): void => {
        const [report]: RoutineReport[] = buildCareReport([ROUTINE], []);

        expect(report?.totals).toEqual({ expected: 0, completed: 0, missed: 0 });
    });
});
