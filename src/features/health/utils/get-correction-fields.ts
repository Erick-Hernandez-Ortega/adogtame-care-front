import type { HealthRecord } from '../contracts/health-record.contract';
import type { CorrectionField, RecordField, RecordKind } from '../types/record-kind.types';

/** What can be corrected in a record, given its state. */
export function getCorrectionFields(kind: RecordKind, record: HealthRecord): RecordField[] {
    const applicable: CorrectionField[] = (kind.correctionFields ?? []).filter(
        (field: CorrectionField): boolean => field.isAvailable(record),
    );

    return [...kind.fields, ...applicable];
}
