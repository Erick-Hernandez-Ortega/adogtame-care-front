import { m } from '@/shared/i18n/paraglide/messages.js';

import { type RoutineDraft, type RoutineType, WEEKDAYS, type Weekday } from './care-routine';

export interface RoutineErrors {
    title?: string;
    timesPerPeriod?: string;
    suggestedTimes?: string;
}

export type ParsedRoutineForm =
    | { isValid: true; routine: RoutineDraft }
    | { isValid: false; errors: RoutineErrors };

const TIME_PATTERN: RegExp = /^([01]\d|2[0-3]):[0-5]\d$/;

const TYPES: RoutineType[] = ['FEEDING', 'WALK', 'HYGIENE', 'OTHER'];

function readText(data: FormData, field: string): string {
    return String(data.get(field) ?? '').trim();
}

/** `8:00, 20:00` into unique `HH:mm` times. */
function readTimes(text: string): string[] {
    const times: string[] = text
        .split(/[\s,;]+/)
        .filter((time: string): boolean => time !== '')
        .map((time: string): string => (/^\d:/.test(time) ? `0${time}` : time));

    return [...new Set(times)];
}

function validate(title: string, count: number, times: string[]): RoutineErrors {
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

export function parseRoutineForm(data: FormData): ParsedRoutineForm {
    const title: string = readText(data, 'title');
    const count: number = Number(readText(data, 'timesPerPeriod'));
    const times: string[] = readTimes(readText(data, 'suggestedTimes'));
    const errors: RoutineErrors = validate(title, count, times);

    if (Object.keys(errors).length > 0) {
        return { isValid: false, errors };
    }

    const isWeekly: boolean = readText(data, 'period') === 'WEEKLY';
    const instructions: string = readText(data, 'instructions');
    const chosen: string[] = data.getAll('weekdays').map(String);

    return {
        isValid: true,
        routine: {
            type: TYPES.find((type): boolean => type === readText(data, 'type')) ?? 'OTHER',
            title,
            instructions: instructions === '' ? null : instructions,
            frequency: {
                period: isWeekly ? 'WEEKLY' : 'DAILY',
                timesPerPeriod: count,
                suggestedTimes: times,
                weekdays: isWeekly
                    ? WEEKDAYS.filter((day: Weekday): boolean => chosen.includes(day))
                    : [],
            },
        },
    };
}
