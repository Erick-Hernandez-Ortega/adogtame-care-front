import { describe, expect, it } from 'vitest';

import type { Agenda, AgendaSources } from '@/app/types/agenda.types';
import type { RoutineReport } from '@/features/care/types/care-report.types';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import type { PetGroup } from '@/shared/api/types/pet-group.types';

import { buildAgenda } from './build-agenda';

// Already the 6th in UTC, still the 5th in Mexico.
const NOW: Date = new Date('2026-12-06T03:00:00Z');

function group<Data>(data: Data): PetGroup<Data>[] {
    return [{ pet: { id: 'p1', name: 'Toby' }, data }];
}

const REPORT: RoutineReport = {
    routine: {
        id: 'r1',
        type: 'WALK',
        title: 'Walk',
        instructions: null,
        frequency: { period: 'DAILY', timesPerPeriod: 1, suggestedTimes: [], weekdays: [] },
        timezone: 'America/Mexico_City',
    },
    totals: { expected: 2, completed: 0, missed: 2 },
    days: [
        { localDay: '2026-12-05', expected: 1, completed: 0, missed: 1 },
        { localDay: '2026-12-06', expected: 1, completed: 0, missed: 1 },
    ],
    weeks: [],
};

function medication(id: string, status: string, plannedEndDate: string): HealthRecord {
    return { id, name: id, status, plannedEndDate };
}

describe('buildAgenda', (): void => {
    const sources: AgendaSources = {
        care: group([REPORT]),
        vaccinations: group([
            {
                id: 'v1',
                vaccineName: 'Rabies',
                appliedDate: '2025-12-01',
                nextDueDate: '2026-12-01',
            },
        ]),
        medications: group([
            medication('open', 'IN_PROGRESS', '2026-12-07'),
            medication('far', 'IN_PROGRESS', '2026-12-20'),
            medication('done', 'COMPLETED', '2026-12-07'),
        ]),
    };
    const agenda: Agenda = buildAgenda(sources, NOW);

    it('starts at today in the time zone of the routines', (): void => {
        expect(agenda.days).toHaveLength(7);
        expect(agenda.days[0]?.date).toBe('2026-12-05');
        expect(agenda.days[0]?.routines.map((entry): string => entry.title)).toEqual(['Walk']);
    });

    it('places dated entries where they fall, without ended medications', (): void => {
        expect(agenda.overdue.map((entry): string => entry.title)).toEqual(['Rabies']);
        expect(agenda.days[2]?.dated.map((entry): string => entry.title)).toEqual(['open']);
        expect(agenda.later.map((entry): string => entry.title)).toEqual(['far']);
    });
});
