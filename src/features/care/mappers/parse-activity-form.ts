import type { ActivityErrors, ParsedActivityForm } from '../types/care-form.types';
import { validateActivityForm } from '../validations/validate-activity-form';

/** The date and time are those of the browser, in `timezone`. */
export function parseActivityForm(
    values: Record<string, string>,
    timezone: string,
    now: Date,
): ParsedActivityForm {
    const date: string = values.date ?? '';
    const time: string = values.time ?? '';
    const errors: ActivityErrors = validateActivityForm(date, time, now);

    if (Object.keys(errors).length > 0) {
        return { isValid: false, errors };
    }

    const notes: string = (values.notes ?? '').trim();

    return {
        isValid: true,
        activity: {
            completedAt: new Date(`${date}T${time}:00`).toISOString(),
            timezone,
            notes: notes === '' ? null : notes,
        },
    };
}
