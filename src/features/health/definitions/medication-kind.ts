import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import { getMedicationStatusLabel } from '../messages/get-status-label';
import type { RecordKind, RecordSummary } from '../types/record-kind.types';
import { describeDate } from '../utils/describe-date';
import { detailField, NOTES_FIELD, nameField, optionalDateField } from './common-fields';
import { MEDICATION_CORRECTIONS } from './medication-corrections';
import { COMPLETION_CORRECTION_RULE, PLANNED_END_RULE } from './medication-date-rules';
import { MEDICATION_TRANSITIONS } from './medication-transitions';

function summarize(record: HealthRecord, locale: string): RecordSummary {
    return {
        title: record.name ?? '',
        status: getMedicationStatusLabel(record.status),
        details: [
            { label: m.health_field_dosage(), value: record.dosage },
            { label: m.health_field_frequency(), value: record.frequency },
            { label: m.health_field_start_date(), value: describeDate(record.startDate, locale) },
            {
                label: m.health_field_planned_end(),
                value: describeDate(record.plannedEndDate, locale),
            },
            { label: m.health_field_ended_date(), value: describeDate(record.endedDate, locale) },
            { label: m.health_field_reason_stopped(), value: record.discontinuationReason },
            { label: m.health_field_notes(), value: record.notes },
        ],
    };
}

export const MEDICATION_KIND: RecordKind = {
    id: 'medications',
    resource: 'medications',
    getTitle: (): string => m.health_medications(),
    fields: [
        nameField('name', (): string => m.health_field_medication()),
        detailField('dosage', (): string => m.health_field_dosage()),
        detailField('frequency', (): string => m.health_field_frequency()),
        optionalDateField('startDate', (): string => m.health_field_start_date(), false),
        optionalDateField('plannedEndDate', (): string => m.health_field_planned_end(), false),
        NOTES_FIELD,
    ],
    readOnlyFields: ['status', 'endedDate', 'discontinuationReason'],
    isCurrent: (record: HealthRecord): boolean =>
        record.status !== 'COMPLETED' && record.status !== 'DISCONTINUED',
    dateRules: [PLANNED_END_RULE, COMPLETION_CORRECTION_RULE],
    correctionFields: MEDICATION_CORRECTIONS,
    transitions: MEDICATION_TRANSITIONS,
    summarize,
};
