import { describe, expect, it } from 'vitest';

import { parseReportSearch } from './parse-report-search';
import { resolveReportPeriod } from './resolve-report-period';

const TODAY: string = '2026-12-05';

describe('report period', (): void => {
    it('drops periods the backend would reject', (): void => {
        const nothing: object = { from: undefined, to: undefined };

        expect(parseReportSearch({ from: '2026-12-05', to: '2026-12-01' })).toEqual(nothing);
        expect(parseReportSearch({ from: '2026-10-01', to: '2026-11-01' })).toEqual(nothing);
        expect(parseReportSearch({ from: '2026-10-01', to: '2026-10-31' })).toEqual({
            from: '2026-10-01',
            to: '2026-10-31',
        });
    });

    it('completes what the address leaves out', (): void => {
        expect(resolveReportPeriod({}, TODAY)).toEqual({ from: '2026-11-06', to: TODAY });
        expect(resolveReportPeriod({ from: '2026-12-01' }, TODAY)).toEqual({
            from: '2026-12-01',
            to: TODAY,
        });
        expect(resolveReportPeriod({ from: '2026-01-01' }, TODAY)).toEqual({
            from: '2026-01-01',
            to: '2026-01-31',
        });
        expect(resolveReportPeriod({ to: '2026-01-30' }, TODAY)).toEqual({
            from: '2026-01-01',
            to: '2026-01-30',
        });
    });
});
