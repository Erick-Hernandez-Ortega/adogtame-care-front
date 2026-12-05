import { m } from '@/shared/i18n/paraglide/messages.js';

export interface ActivityDraft {
    /** UTC instant. */
    completedAt: string;
    timezone: string;
    notes: string | null;
}

export interface ActivityErrors {
    date?: string;
    time?: string;
}

export type ParsedActivityForm =
    | { isValid: true; activity: ActivityDraft }
    | { isValid: false; errors: ActivityErrors };

/** The date and time are those of the browser, in `timezone`. */
export function parseActivityForm(
    values: Record<string, string>,
    timezone: string,
    now: Date,
): ParsedActivityForm {
    const date: string = values.date ?? '';
    const time: string = values.time ?? '';

    if (date === '' || time === '') {
        return {
            isValid: false,
            errors: {
                ...(date === '' ? { date: m.field_required() } : {}),
                ...(time === '' ? { time: m.field_required() } : {}),
            },
        };
    }

    const instant: Date = new Date(`${date}T${time}:00`);

    if (instant.getTime() > now.getTime()) {
        return { isValid: false, errors: { time: m.care_error_future() } };
    }

    const notes: string = (values.notes ?? '').trim();

    return {
        isValid: true,
        activity: {
            completedAt: instant.toISOString(),
            timezone,
            notes: notes === '' ? null : notes,
        },
    };
}
