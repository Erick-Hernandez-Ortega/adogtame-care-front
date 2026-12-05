import { m } from '@/shared/i18n/paraglide/messages.js';

import { eventDateField, nameField, notesField } from '../common-fields';
import { describeDate } from '../describe-date';
import type { HealthRecord } from '../health-record';
import type { RecordKind, RecordSummary } from '../record-kind';

export const VISIT_KIND: RecordKind = {
    id: 'visits',
    resource: 'veterinary-visits',
    getTitle: (): string => m.health_visits(),
    fields: [
        { ...nameField('reason', (): string => m.health_field_visit_reason()), type: 'multiline' },
        eventDateField('visitDate', (): string => m.health_field_visit_date()),
        notesField('diagnosis', (): string => m.health_field_diagnosis()),
        notesField('observations', (): string => m.health_field_observations()),
    ],
    readOnlyFields: [],
    transitions: [],
    summarize: (record: HealthRecord, locale: string): RecordSummary => ({
        title: record.reason ?? '',
        details: [
            { label: m.health_field_visit_date(), value: describeDate(record.visitDate, locale) },
            { label: m.health_field_diagnosis(), value: record.diagnosis },
            { label: m.health_field_observations(), value: record.observations },
        ],
    }),
};
