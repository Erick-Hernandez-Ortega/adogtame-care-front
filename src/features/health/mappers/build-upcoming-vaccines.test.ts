import { describe, expect, it } from 'vitest';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { UpcomingVaccine } from '../types/upcoming-vaccine.types';
import { buildUpcomingVaccines } from './build-upcoming-vaccines';

const TODAY: string = '2026-12-05';

function dose(
    id: string,
    vaccineName: string,
    appliedDate: string,
    nextDueDate: string | null,
): HealthRecord {
    return { id, vaccineName, appliedDate, nextDueDate };
}

function build(records: HealthRecord[]): string[] {
    return buildUpcomingVaccines([{ petId: 'a', records }], TODAY).map(
        (vaccine: UpcomingVaccine): string => `${vaccine.recordId} ${vaccine.timing}`,
    );
}

describe('buildUpcomingVaccines', (): void => {
    it('lists late and close doses, the most urgent first', (): void => {
        expect(
            build([
                dose('edge', 'D', '2026-01-01', '2027-01-04'),
                dose('far', 'E', '2026-01-01', '2027-01-05'),
                dose('today', 'B', '2025-12-05', TODAY),
                dose('late', 'A', '2024-01-01', '2025-01-01'),
                dose('none', 'C', '2026-01-01', null),
            ]),
        ).toEqual(['late overdue', 'today today', 'edge upcoming']);
    });

    it('forgets the date of a dose that was already repeated', (): void => {
        expect(
            build([
                dose('old', 'Rabies', '2025-01-01', '2026-01-01'),
                dose('new', ' rabies ', '2026-01-02', '2027-06-01'),
            ]),
        ).toEqual([]);
        expect(
            build([
                dose('old', 'Rabies', '2025-01-01', '2026-01-01'),
                dose('new', 'Rabies', '2026-01-02', null),
            ]),
        ).toEqual([]);
    });

    it('keeps the doses of each pet apart', (): void => {
        const vaccines: UpcomingVaccine[] = buildUpcomingVaccines(
            [
                { petId: 'a', records: [dose('a1', 'Rabies', '2025-01-01', '2026-12-10')] },
                { petId: 'b', records: [dose('b1', 'Rabies', '2026-01-01', '2026-12-08')] },
            ],
            TODAY,
        );

        expect(vaccines.map((vaccine: UpcomingVaccine): string => vaccine.petId)).toEqual([
            'b',
            'a',
        ]);
    });
});
