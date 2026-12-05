import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RecordField } from '../types/record-kind.types';
import { notesField, optionalDateField } from './common-fields';

export const ENDED_DATE_FIELD: RecordField = optionalDateField(
    'endedDate',
    (): string => m.health_field_ended_date(),
    true,
);

export const DISCONTINUATION_REASON_FIELD: RecordField = notesField(
    'discontinuationReason',
    (): string => m.health_field_reason_stopped(),
);
