import type { HealthKindId, RecordTransitionId } from '../types/record-kind.types';
import type { RecordValues } from './health-record.contract';

export interface RecordTarget {
    petId: string;
    kind: HealthKindId;
}

export interface RecordSave extends RecordTarget {
    /** Absent for a new record. */
    recordId?: string | undefined;
    values: RecordValues;
}

export interface RecordChange extends RecordTarget {
    recordId: string;
    action: RecordTransitionId | 'delete';
    values: RecordValues;
}

export interface UpcomingVaccinesQuery {
    petIds: string[];
}
