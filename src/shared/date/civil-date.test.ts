import { describe, expect, it } from 'vitest';

import { parseCivilDate, toCivilDate } from './civil-date';

describe('civil dates', (): void => {
    it('keeps the same day both ways', (): void => {
        for (const date of ['2024-02-29', '2026-01-01', '2026-12-31']) {
            expect(toCivilDate(parseCivilDate(date) as Date)).toBe(date);
        }
    });

    it('has no date for an empty value', (): void => {
        expect(parseCivilDate('')).toBeUndefined();
    });
});
