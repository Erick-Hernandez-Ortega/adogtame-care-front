import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RecordField } from '../types/record-kind.types';

const DECIMAL_PATTERN: RegExp = /^\d{1,6}(\.\d{1,4})?$/;

/** Translated problem of the text of a field, or `undefined` when it can be sent. */
export function validateRecordField(
    field: RecordField,
    text: string,
    today: string,
): string | undefined {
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
