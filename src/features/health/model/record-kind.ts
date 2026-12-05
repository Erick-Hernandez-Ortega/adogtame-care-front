import type { Detail } from '@/shared/adogtame-care-ui/detail-list/detail-list';

import type { HealthRecord } from './health-record';
import type { RecordField } from './record-field';

export type HealthKindId =
    | 'weight'
    | 'vaccinations'
    | 'medications'
    | 'allergies'
    | 'conditions'
    | 'visits';

export type RecordTransitionId = 'complete' | 'discontinue' | 'resolve' | 'reopen';

/** A change of state with its own backend endpoint. */
export interface RecordTransition {
    id: RecordTransitionId;
    getLabel: () => string;
    fields: RecordField[];
    isAvailable: (record: HealthRecord) => boolean;
}

export interface RecordSummary {
    title: string;
    status?: string;
    details: Detail[];
}

/** Everything that differs between the kinds of health record. */
export interface RecordKind {
    id: HealthKindId;
    /** Path segment in the backend. */
    resource: string;
    getTitle: () => string;
    fields: RecordField[];
    /** Properties listed by the backend besides the editable ones. */
    readOnlyFields: string[];
    summarize: (record: HealthRecord, locale: string) => RecordSummary;
    transitions: RecordTransition[];
}
