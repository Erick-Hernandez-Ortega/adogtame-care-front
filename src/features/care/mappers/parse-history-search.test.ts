import { describe, expect, it } from 'vitest';

import { parseHistorySearch } from './parse-history-search';

const ROUTINE: string = '2e5fe812-28cc-410b-a0c8-95995df1f0df';

describe('parseHistorySearch', (): void => {
    it('keeps usable filters and blanks the rest', (): void => {
        expect(
            parseHistorySearch({ routineId: ROUTINE, from: '2026-01-01', to: '' }),
        ).toStrictEqual({ routineId: ROUTINE, from: '2026-01-01', to: undefined });
        expect(parseHistorySearch({ routineId: 'all', from: '2026-02-30', to: 4 })).toStrictEqual({
            routineId: undefined,
            from: undefined,
            to: undefined,
        });
    });

    it('ignores a period that ends before it starts', (): void => {
        expect(parseHistorySearch({ from: '2026-02-01', to: '2026-01-01' })).toStrictEqual({
            routineId: undefined,
            from: undefined,
            to: undefined,
        });
    });
});
