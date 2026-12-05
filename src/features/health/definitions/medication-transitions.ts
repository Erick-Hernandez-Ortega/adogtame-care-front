import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { RecordField, RecordTransition } from '../types/record-kind.types';
import { notesField, optionalDateField } from './common-fields';

const ENDED_DATE_FIELD: RecordField = optionalDateField(
    'endedDate',
    (): string => m.health_field_ended_date(),
    true,
);

function isOpen(record: HealthRecord): boolean {
    return record.status === 'OPEN';
}

export const MEDICATION_TRANSITIONS: RecordTransition[] = [
    {
        id: 'complete',
        getLabel: (): string => m.health_complete(),
        fields: [ENDED_DATE_FIELD],
        isAvailable: isOpen,
    },
    {
        id: 'discontinue',
        getLabel: (): string => m.health_discontinue(),
        fields: [
            ENDED_DATE_FIELD,
            notesField('discontinuationReason', (): string => m.health_field_reason_stopped()),
        ],
        isAvailable: isOpen,
    },
    {
        id: 'reopen',
        getLabel: (): string => m.health_reopen(),
        fields: [],
        isAvailable: (record: HealthRecord): boolean => !isOpen(record),
    },
];
