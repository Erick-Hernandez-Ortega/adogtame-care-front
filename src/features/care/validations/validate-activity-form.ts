import { m } from '@/shared/i18n/paraglide/messages.js';

import type { ActivityErrors } from '../types/care-form.types';

/** The date and time are those of the browser. */
export function validateActivityForm(date: string, time: string, now: Date): ActivityErrors {
    if (date === '' || time === '') {
        return {
            ...(date === '' ? { date: m.field_required() } : {}),
            ...(time === '' ? { time: m.field_required() } : {}),
        };
    }

    return new Date(`${date}T${time}:00`).getTime() > now.getTime()
        ? { time: m.care_error_future() }
        : {};
}
