import type { Choice } from '@/shared/adogtame-care-ui/choice-group/choice-group';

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

export const NAME_MAXIMUM_LENGTH: number = 255;

export const NOTES_MAXIMUM_LENGTH: number = 2000;
