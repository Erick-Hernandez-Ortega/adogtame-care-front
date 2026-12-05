import { describe, expect, it } from 'vitest';

import type { HealthRecord } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import { pickOverviewRecords } from './pick-overview-records';

function buildRecords(statuses: string[]): HealthRecord[] {
    return statuses.map(
        (status: string, index: number): HealthRecord => ({
            id: String(index),
            status,
        }),
    );
}

function ids(records: HealthRecord[]): string[] {
    return records.map((record: HealthRecord): string => record.id);
}

describe('pickOverviewRecords', (): void => {
    it('lists every record that still matters, however many', (): void => {
        const records: HealthRecord[] = buildRecords(['A', 'COMPLETED', 'B', 'C', 'D', 'E']);

        expect(ids(pickOverviewRecords(HEALTH_KINDS.medications, records))).toEqual([
            '0',
            '2',
            '3',
            '4',
            '5',
        ]);
        expect(pickOverviewRecords(HEALTH_KINDS.allergies, records)).toHaveLength(6);
        expect(
            pickOverviewRecords(HEALTH_KINDS.conditions, buildRecords(['RESOLVED'])),
        ).toHaveLength(0);
    });

    it('keeps the latest of the kinds that are history', (): void => {
        const records: HealthRecord[] = buildRecords(['', '', '', '']);

        expect(ids(pickOverviewRecords(HEALTH_KINDS.weight, records))).toEqual(['0', '1', '2']);
    });
});
