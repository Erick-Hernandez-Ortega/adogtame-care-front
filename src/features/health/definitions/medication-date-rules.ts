import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { DateRule } from '../types/record-kind.types';

export const PLANNED_END_RULE: DateRule = {
    field: 'plannedEndDate',
    follows: 'startDate',
    allowsSameDay: true,
    getMessage: (): string => m.health_error_planned_end(),
};

export const COMPLETION_RULE: DateRule = {
    field: 'endedDate',
    follows: 'startDate',
    allowsSameDay: true,
    getMessage: (): string => m.health_error_ended(),
};

/** Correcting a completed medication; a discontinued one may end before its start. */
export const COMPLETION_CORRECTION_RULE: DateRule = {
    ...COMPLETION_RULE,
    isApplicable: (record: HealthRecord | undefined): boolean => record?.status === 'COMPLETED',
};
