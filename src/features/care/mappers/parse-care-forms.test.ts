import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { ParsedRoutineForm } from '../types/care-form.types';
import { parseActivityForm } from './parse-activity-form';
import { parseRoutineForm } from './parse-routine-form';

function routineData(entries: [string, string][]): FormData {
    const data: FormData = new FormData();

    for (const [name, value] of entries) {
        data.append(name, value);
    }

    return data;
}

describe('care forms', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('reads times and keeps weekdays only for weekly routines', (): void => {
        const base: [string, string][] = [
            ['type', 'WALK'],
            ['title', ' Walk '],
            ['timesPerPeriod', '2'],
            ['suggestedTimes', '8:00, 20:00 8:00'],
            ['weekdays', 'FRIDAY'],
            ['weekdays', 'MONDAY'],
        ];
        const weekly: ParsedRoutineForm = parseRoutineForm(
            routineData([...base, ['period', 'WEEKLY']]),
        );
        const daily: ParsedRoutineForm = parseRoutineForm(
            routineData([...base, ['period', 'DAILY']]),
        );

        expect(weekly.isValid && weekly.routine.frequency).toEqual({
            period: 'WEEKLY',
            timesPerPeriod: 2,
            suggestedTimes: ['08:00', '20:00'],
            weekdays: ['MONDAY', 'FRIDAY'],
        });
        expect(daily.isValid && daily.routine.frequency.weekdays).toEqual([]);
    });

    it('explains invalid routines', (): void => {
        const result: ParsedRoutineForm = parseRoutineForm(
            routineData([
                ['timesPerPeriod', '0'],
                ['suggestedTimes', '25:00'],
            ]),
        );

        expect(result.isValid ? [] : Object.keys(result.errors)).toEqual([
            'title',
            'timesPerPeriod',
            'suggestedTimes',
        ]);
    });

    it('rejects activities in the future', (): void => {
        const now: Date = new Date('2026-12-05T12:00:00');

        expect(parseActivityForm({ date: '2026-12-05', time: '12:01' }, 'UTC', now).isValid).toBe(
            false,
        );
        expect(parseActivityForm({ date: '2026-12-05', time: '11:59' }, 'UTC', now).isValid).toBe(
            true,
        );
    });
});
