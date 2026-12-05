import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { RoutineProgress } from '../types/care-view.types';
import { describeProgress } from './describe-progress';

function progress(completed: number, expected: number): RoutineProgress {
    return {
        routine: {
            id: 'r1',
            type: 'WALK',
            title: 'Walk',
            instructions: null,
            frequency: { period: 'WEEKLY', timesPerPeriod: 2, suggestedTimes: [], weekdays: [] },
            timezone: 'UTC',
        },
        span: 'week',
        current: { completed, expected },
        recentDays: [],
    };
}

describe('describeProgress', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('never counts over zero', (): void => {
        expect(describeProgress(progress(0, 0))).toBe('Nothing due this week');
        expect(describeProgress(progress(1, 0))).toBe('Done this week: 1');
        expect(describeProgress(progress(1, 2))).toBe('1 of 2 this week');
    });
});
