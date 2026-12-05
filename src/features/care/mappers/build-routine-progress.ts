import { getLocalDate, getWeekStart } from '@/shared/date/shift-civil-date';

import type { CareRoutine } from '../contracts/care-routine.contract';
import type { CareDay, CareWeek, RoutineSummary } from '../contracts/care-summary.contract';
import type { RoutineProgress } from '../types/care-view.types';

const RECENT_DAYS: number = 7;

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
