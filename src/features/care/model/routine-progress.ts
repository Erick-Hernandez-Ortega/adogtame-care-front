import { getLocalDate, getWeekStart } from '@/shared/date/shift-civil-date';

import type { CareRoutine } from './care-routine';
import type { CareCounts, CareDay, CareWeek, RoutineSummary } from './care-summary';

const RECENT_DAYS: number = 7;

export interface RoutineProgress {
    routine: CareRoutine;
    /** Whether the routine counts by day, or by week when it has no fixed days. */
    span: 'day' | 'week';
    /** Expected and completed in the current day or week of the routine's time zone. */
    current: CareCounts;
    /** The latest days, oldest first. Empty for routines counted by week. */
    recentDays: CareDay[];
}

export function buildRoutineProgress(
    routine: CareRoutine,
    summary: RoutineSummary | undefined,
    now: Date,
): RoutineProgress {
    const today: string = getLocalDate(now, routine.timezone);
    const isWeekly: boolean =
        routine.frequency.period === 'WEEKLY' && routine.frequency.weekdays.length === 0;
    const days: CareDay[] = (summary?.days ?? []).filter(
        (day: CareDay): boolean => day.localDay <= today,
    );
    const current: CareDay | CareWeek | undefined = isWeekly
        ? summary?.weeks.find((week: CareWeek): boolean => week.weekStart === getWeekStart(today))
        : days.find((day: CareDay): boolean => day.localDay === today);

    return {
        routine,
        span: isWeekly ? 'week' : 'day',
        current: { expected: current?.expected ?? 0, completed: current?.completed ?? 0 },
        recentDays: days.slice(-RECENT_DAYS),
    };
}

export function isPending({ current }: RoutineProgress): boolean {
    return current.completed < current.expected;
}
