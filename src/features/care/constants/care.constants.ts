import type { Weekday } from '../types/care.types';

export const WEEKDAYS: Weekday[] = [
    'MONDAY',
    'TUESDAY',
    'WEDNESDAY',
    'THURSDAY',
    'FRIDAY',
    'SATURDAY',
    'SUNDAY',
];

export const HISTORY_DAYS: number = 30;

/** The longest period the backend summarizes, both ends included. */
export const REPORT_MAXIMUM_DAYS: number = 31;
