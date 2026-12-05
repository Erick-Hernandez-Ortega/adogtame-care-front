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

/** An order the backend requires between two dates of a record. */
export interface DateRule {
    /** Date that must come later. The problem is shown on it. */
    field: string;
    /** Date it follows. */
    follows: string;
    allowsSameDay: boolean;
    getMessage: () => string;
    /** For rules that depend on the state of the stored record. */
    isApplicable?: (record: HealthRecord | undefined) => boolean;
}

/** A property that can only be corrected while the record is in some states. */
export interface CorrectionField extends RecordField {
    isAvailable: (record: HealthRecord) => boolean;
}

/** A change of state with its own backend endpoint. */
export interface RecordTransition {
    id: RecordTransitionId;
    getLabel: () => string;
    fields: RecordField[];
    dateRules?: DateRule[];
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
    /** Properties listed by the backend besides `fields`. */
    readOnlyFields: string[];
    /** Checked when creating and correcting. Changes of state have their own. */
    dateRules?: DateRule[];
    /** Offered when correcting a record they apply to, never when creating one. */
    correctionFields?: CorrectionField[];
    summarize: (record: HealthRecord, locale: string) => RecordSummary;
    /**
     * Whether a record matters today. Views across pets list all of those; kinds
     * without it show their latest records.
     */
    isCurrent?: (record: HealthRecord) => boolean;
    transitions: RecordTransition[];
}
