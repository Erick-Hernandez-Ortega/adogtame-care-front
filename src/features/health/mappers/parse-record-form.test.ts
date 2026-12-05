import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { ParsedRecordForm } from '../types/record-form.types';
import { parseRecordForm } from './parse-record-form';

const TODAY: string = '2026-12-05';

function parseWeight(weightKg: string, measuredDate: string = TODAY): ParsedRecordForm {
    return parseRecordForm(HEALTH_KINDS.weight.fields, { weightKg, measuredDate }, TODAY);
}

describe('parseRecordForm', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('accepts a decimal comma', (): void => {
        expect(parseWeight(' 12,5 ')).toEqual({
            isValid: true,
            values: { weightKg: '12.5', measuredDate: TODAY },
        });
    });

    it('rejects weights the backend would not store', (): void => {
        for (const weight of ['0', '-1', 'abc', '1.23456']) {
            expect(parseWeight(weight).isValid).toBe(false);
        }
    });

    it('requires fields and keeps past events out of the future', (): void => {
        expect(parseWeight('', '2026-12-06')).toEqual({
            isValid: false,
            errors: {
                weightKg: 'This field is required.',
                measuredDate: 'The date cannot be in the future.',
            },
        });
    });

    it('sends empty optional fields as null and lets plans be in the future', (): void => {
        const result: ParsedRecordForm = parseRecordForm(
            HEALTH_KINDS.vaccinations.fields,
            { vaccineName: 'Rabies', appliedDate: TODAY, nextDueDate: '2027-12-05' },
            TODAY,
        );

        expect(result.isValid && result.values.nextDueDate).toBe('2027-12-05');
        expect(parseRecordForm(HEALTH_KINDS.conditions.fields, { name: 'A' }, TODAY)).toEqual({
            isValid: true,
            values: { name: 'A', diagnosedDate: null, notes: null },
        });
    });
});
