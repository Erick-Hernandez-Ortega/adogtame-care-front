import { WEEKDAYS } from '../constants/care.constants';
import type { RoutineType, Weekday } from '../types/care.types';
import type { ParsedRoutineForm, RoutineErrors } from '../types/care-form.types';
import { validateRoutineForm } from '../validations/validate-routine-form';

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

export function parseRoutineForm(data: FormData): ParsedRoutineForm {
    const title: string = readText(data, 'title');
    const count: number = Number(readText(data, 'timesPerPeriod'));
    const times: string[] = readTimes(readText(data, 'suggestedTimes'));
    const errors: RoutineErrors = validateRoutineForm(title, count, times);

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
