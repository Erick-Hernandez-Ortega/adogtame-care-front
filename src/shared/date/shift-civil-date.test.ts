import { describe, expect, it } from 'vitest';

import { getLocalDate, getWeekStart, shiftCivilDate } from './shift-civil-date';

describe('civil date arithmetic', (): void => {
    it('crosses months and years', (): void => {
        expect(shiftCivilDate('2026-01-01', -1)).toBe('2025-12-31');
        expect(shiftCivilDate('2024-02-28', 1)).toBe('2024-02-29');
    });

    it('starts weeks on Monday', (): void => {
        expect(getWeekStart('2026-12-05')).toBe('2026-11-30');
        expect(getWeekStart('2026-11-30')).toBe('2026-11-30');
        expect(getWeekStart('2026-12-06')).toBe('2026-11-30');
    });

    it('reads the day of a time zone', (): void => {
        const instant: Date = new Date('2026-12-05T03:00:00Z');

        expect(getLocalDate(instant, 'America/Mexico_City')).toBe('2026-12-04');
        expect(getLocalDate(instant, 'Asia/Tokyo')).toBe('2026-12-05');
    });
});
