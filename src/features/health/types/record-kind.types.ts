import type { Choice } from '@/shared/adogtame-care-ui/choice-group/choice.types';
import type { Detail } from '@/shared/adogtame-care-ui/detail-list/detail.types';

import type { HealthRecord } from '../contracts/health-record.contract';

export type RecordFieldType = 'text' | 'multiline' | 'date' | 'decimal' | 'choice';

export interface RecordField {
    /** Name of the property in the backend. */
    name: string;
    getLabel: () => string;
    type: RecordFieldType;
    isRequired: boolean;
    /**
     * Longest text accepted, for text fields.
     */
    maximumLength?: number;
    /** Dates that describe something that already happened. */
    isPastOnly?: boolean;
    /** Options of a `choice` field. */
    getOptions?: () => Choice[];
    /** Value of a new record. */
    getDefault?: () => string;
}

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
