import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { getPetAge } from './get-pet-age';

function ageSince(date: string): string {
    return getPetAge({ date, accuracy: 'EXACT' }, '2026-12-05');
}

describe('getPetAge', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('counts full months and years', (): void => {
        expect(ageSince('2026-12-01')).toBe('Less than a month');
        expect(ageSince('2026-11-05')).toBe('1 month');
        expect(ageSince('2026-11-06')).toBe('Less than a month');
        expect(ageSince('2026-02-01')).toBe('10 months');
        expect(ageSince('2025-12-05')).toBe('1 year');
        expect(ageSince('2023-03-15')).toBe('3 years');
    });

    it('says when the birth date is an estimate', (): void => {
        expect(getPetAge({ date: '2024-05-01', accuracy: 'APPROXIMATE' }, '2026-12-05')).toBe(
            'About 2 years',
        );
    });
});
