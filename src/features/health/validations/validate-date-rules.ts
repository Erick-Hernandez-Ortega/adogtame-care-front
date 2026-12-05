import type { HealthRecord, RecordValues } from '../contracts/health-record.contract';
import type { RecordErrors } from '../types/record-form.types';
import type { DateRule } from '../types/record-kind.types';

/**
 * Problems between the dates of a form. A date the form does not offer is taken
 * from the stored record, as when completing a medication.
 */
export function validateDateRules(
    rules: DateRule[],
    values: RecordValues,
    stored: HealthRecord | undefined,
): RecordErrors {
    const errors: RecordErrors = {};

    for (const rule of rules) {
        const later: string | null | undefined = values[rule.field];
        const earlier: string | null | undefined =
            rule.follows in values ? values[rule.follows] : stored?.[rule.follows];

        if (!later || !earlier || rule.isApplicable?.(stored) === false) {
            continue;
        }

        // Civil dates in `YYYY-MM-DD` compare correctly as text.
        if (later < earlier || (later === earlier && !rule.allowsSameDay)) {
            errors[rule.field] = rule.getMessage();
        }
    }

    return errors;
}
