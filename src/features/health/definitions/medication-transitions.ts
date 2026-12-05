import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { RecordTransition } from '../types/record-kind.types';
import { DISCONTINUATION_REASON_FIELD, ENDED_DATE_FIELD } from './medication-closure-fields';
import { COMPLETION_RULE } from './medication-date-rules';

function isOpen(record: HealthRecord): boolean {
    return record.status === 'OPEN';
}

export const MEDICATION_TRANSITIONS: RecordTransition[] = [
    {
        id: 'complete',
        getLabel: (): string => m.health_complete(),
        fields: [ENDED_DATE_FIELD],
        dateRules: [COMPLETION_RULE],
        isAvailable: isOpen,
    },
    {
        id: 'discontinue',
        getLabel: (): string => m.health_discontinue(),
        fields: [ENDED_DATE_FIELD, DISCONTINUATION_REASON_FIELD],
        isAvailable: isOpen,
    },
    {
        id: 'reopen',
        getLabel: (): string => m.health_reopen(),
        fields: [],
        isAvailable: (record: HealthRecord): boolean => !isOpen(record),
    },
];
