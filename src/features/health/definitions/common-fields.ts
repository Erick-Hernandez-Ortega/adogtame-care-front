import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { NAME_MAXIMUM_LENGTH, NOTES_MAXIMUM_LENGTH } from '../constants/record.constants';
import type { RecordField } from '../types/record-kind.types';

export function nameField(name: string, getLabel: () => string): RecordField {
    return { name, getLabel, type: 'text', isRequired: true, maximumLength: NAME_MAXIMUM_LENGTH };
}

export function notesField(name: string, getLabel: () => string): RecordField {
    return {
        name,
        getLabel,
        type: 'multiline',
        isRequired: false,
        maximumLength: NOTES_MAXIMUM_LENGTH,
    };
}

/** A short optional description, such as a dosage. */
export function detailField(name: string, getLabel: () => string): RecordField {
    return { ...notesField(name, getLabel), type: 'text' };
}

/** The day something happened. New records start at today. */
export function eventDateField(name: string, getLabel: () => string): RecordField {
    return {
        name,
        getLabel,
        type: 'date',
        isRequired: true,
        isPastOnly: true,
        getDefault: getCurrentUtcDate,
    };
}

export function optionalDateField(
    name: string,
    getLabel: () => string,
    isPastOnly: boolean,
): RecordField {
    return { name, getLabel, type: 'date', isRequired: false, isPastOnly };
}

export const NOTES_FIELD: RecordField = notesField('notes', (): string => m.health_field_notes());
