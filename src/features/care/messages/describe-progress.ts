import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RoutineProgress } from '../types/care-view.types';

export function describeProgress({ span, current }: RoutineProgress): string {
    if (current.expected === 0 && current.completed === 0) {
        return span === 'day' ? m.care_nothing_today() : m.care_nothing_this_week();
    }

    const counts: { completed: number; expected: number } = {
        completed: current.completed,
        expected: current.expected,
    };

    // Nothing is expected in the week a weekly routine is created, yet it can be done.
    if (current.expected === 0) {
        const done: { completed: number } = { completed: current.completed };

        return span === 'day' ? m.care_done_today(done) : m.care_done_this_week(done);
    }

    return span === 'day' ? m.care_today_progress(counts) : m.care_week_progress(counts);
}
