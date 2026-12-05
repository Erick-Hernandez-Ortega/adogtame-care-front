import type { HealthRecord } from '../contracts/health-record.contract';
import type { CorrectionField } from '../types/record-kind.types';
import { DISCONTINUATION_REASON_FIELD, ENDED_DATE_FIELD } from './medication-closure-fields';

/** How a medication ended. The backend rejects these while it is still open. */
export const MEDICATION_CORRECTIONS: CorrectionField[] = [
    {
        ...ENDED_DATE_FIELD,
        isAvailable: (record: HealthRecord): boolean => record.status !== 'OPEN',
    },
    {
        ...DISCONTINUATION_REASON_FIELD,
        isAvailable: (record: HealthRecord): boolean => record.status === 'DISCONTINUED',
    },
];
