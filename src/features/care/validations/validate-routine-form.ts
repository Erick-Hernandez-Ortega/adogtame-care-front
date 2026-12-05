import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RoutineErrors } from '../types/care-form.types';

const TIME_PATTERN: RegExp = /^([01]\d|2[0-3]):[0-5]\d$/;

export function validateRoutineForm(title: string, count: number, times: string[]): RoutineErrors {
    const errors: RoutineErrors = {};

    if (title === '') {
        errors.title = m.field_required();
    }

    if (!Number.isInteger(count) || count < 1 || count > 1000) {
        errors.timesPerPeriod = m.care_error_count();
    }

    if (times.length > 24 || !times.every((time: string): boolean => TIME_PATTERN.test(time))) {
        errors.suggestedTimes = m.care_error_times();
    }

    return errors;
}
