import { m } from '@/shared/i18n/paraglide/messages.js';

import { eventDateField, nameField, optionalDateField } from '../common-fields';
import { describeDate } from '../describe-date';
import type { HealthRecord } from '../health-record';
import type { RecordKind, RecordSummary } from '../record-kind';

export const VACCINATION_KIND: RecordKind = {
    id: 'vaccinations',
    resource: 'vaccination-records',
    getTitle: (): string => m.health_vaccinations(),
    fields: [
        nameField('vaccineName', (): string => m.health_field_vaccine()),
        eventDateField('appliedDate', (): string => m.health_field_applied_date()),
        optionalDateField('nextDueDate', (): string => m.health_field_next_due(), false),
    ],
    readOnlyFields: [],
    transitions: [],
    summarize: (record: HealthRecord, locale: string): RecordSummary => ({
        title: record.vaccineName ?? '',
        details: [
            {
                label: m.health_field_applied_date(),
                value: describeDate(record.appliedDate, locale),
            },
            { label: m.health_field_next_due(), value: describeDate(record.nextDueDate, locale) },
        ],
    }),
};
