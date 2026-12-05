import { OVERVIEW_RECORD_COUNT } from '../constants/record.constants';
import type { HealthRecord } from '../contracts/health-record.contract';
import type { RecordKind } from '../types/record-kind.types';

/** What a view across pets shows of the records of one pet, listed newest first. */
export function pickOverviewRecords(kind: RecordKind, records: HealthRecord[]): HealthRecord[] {
    return kind.isCurrent === undefined
        ? records.slice(0, OVERVIEW_RECORD_COUNT)
        : records.filter(kind.isCurrent);
}
