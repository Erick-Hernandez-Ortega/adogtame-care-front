import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RecordField } from './record-field';

export type RecordValues = Record<string, string | null>;

export type RecordErrors = Record<string, string>;

export type ParsedRecordForm =
    | { isValid: true; values: RecordValues }
    | { isValid: false; errors: RecordErrors };

const DECIMAL_PATTERN: RegExp = /^\d{1,6}(\.\d{1,4})?$/;

function validate(field: RecordField, text: string, today: string): string | undefined {
    if (text === '') {
        return field.isRequired ? m.field_required() : undefined;
    }

    // Civil dates in `YYYY-MM-DD` compare correctly as text.
    if (field.type === 'date' && field.isPastOnly === true && text > today) {
        return m.pet_error_birth_future();
    }

    if (field.type === 'decimal' && !(DECIMAL_PATTERN.test(text) && Number(text) > 0)) {
        return m.health_error_decimal();
    }

    return undefined;
}

function readText(field: RecordField, raw: Record<string, string>): string {
    const text: string = (raw[field.name] ?? '').trim();

    // Decimal commas are common where Spanish is spoken.
    return field.type === 'decimal' ? text.replace(',', '.') : text;
}

/** Early feedback and the values to send. Empty optional fields become `null`. */
export function parseRecordForm(
    fields: RecordField[],
    raw: Record<string, string>,
    today: string,
): ParsedRecordForm {
    const values: RecordValues = {};
    const errors: RecordErrors = {};

    for (const field of fields) {
        const text: string = readText(field, raw);
        const error: string | undefined = validate(field, text, today);

        if (error !== undefined) {
            errors[field.name] = error;
        }

        values[field.name] = text === '' ? null : text;
    }

    return Object.keys(errors).length > 0 ? { isValid: false, errors } : { isValid: true, values };
}
