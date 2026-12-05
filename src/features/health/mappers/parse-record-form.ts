import type { RecordValues } from '../contracts/health-record.contract';
import type { ParsedRecordForm, RecordErrors } from '../types/record-form.types';
import type { RecordField } from '../types/record-kind.types';
import { validateRecordField } from '../validations/validate-record-field';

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
        const error: string | undefined = validateRecordField(field, text, today);

        if (error !== undefined) {
            errors[field.name] = error;
        }

        values[field.name] = text === '' ? null : text;
    }

    return Object.keys(errors).length > 0 ? { isValid: false, errors } : { isValid: true, values };
}
