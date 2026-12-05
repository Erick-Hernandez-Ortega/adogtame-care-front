import { describe, expect, it } from 'vitest';

import type { HealthRecord } from '../contracts/health-record.contract';
import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { DateRule, RecordTransition } from '../types/record-kind.types';
import { validateDateRules } from './validate-date-rules';

const VACCINE: DateRule[] = HEALTH_KINDS.vaccinations.dateRules ?? [];
const MEDICATION: DateRule[] = HEALTH_KINDS.medications.dateRules ?? [];
const COMPLETE: DateRule[] =
    HEALTH_KINDS.medications.transitions.find(
        (transition: RecordTransition): boolean => transition.id === 'complete',
    )?.dateRules ?? [];

function medication(status: string): HealthRecord {
    return { id: 'm1', status, startDate: '2026-02-10' };
}

describe('validateDateRules', (): void => {
    it('wants the next dose after the application', (): void => {
        const sameDay: object = { appliedDate: '2026-02-10', nextDueDate: '2026-02-10' };
        const later: object = { appliedDate: '2026-02-10', nextDueDate: '2026-02-11' };

        expect(validateDateRules(VACCINE, { ...sameDay }, undefined)).toHaveProperty('nextDueDate');
        expect(validateDateRules(VACCINE, { ...later }, undefined)).toEqual({});
    });

    it('accepts a medication that starts and ends the same day, or has one date', (): void => {
        expect(
            validateDateRules(
                MEDICATION,
                { startDate: '2026-02-10', plannedEndDate: '2026-02-10' },
                undefined,
            ),
        ).toEqual({});
        expect(
            validateDateRules(
                MEDICATION,
                { startDate: null, plannedEndDate: '2026-01-01' },
                undefined,
            ),
        ).toEqual({});
    });

    it('compares a completion with the stored start', (): void => {
        expect(
            validateDateRules(COMPLETE, { endedDate: '2026-02-09' }, medication('OPEN')),
        ).toHaveProperty('endedDate');
    });

    it('lets only a discontinued medication end before it started', (): void => {
        const values: object = { startDate: '2026-02-10', endedDate: '2026-02-09' };

        expect(
            validateDateRules(MEDICATION, { ...values }, medication('COMPLETED')),
        ).toHaveProperty('endedDate');
        expect(validateDateRules(MEDICATION, { ...values }, medication('DISCONTINUED'))).toEqual(
            {},
        );
    });
});
