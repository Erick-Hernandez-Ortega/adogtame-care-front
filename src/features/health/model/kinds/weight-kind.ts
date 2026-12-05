import { m } from '@/shared/i18n/paraglide/messages.js';

import { eventDateField } from '../common-fields';
import { describeDate } from '../describe-date';
import type { HealthRecord } from '../health-record';
import type { RecordKind, RecordSummary } from '../record-kind';

export const WEIGHT_KIND: RecordKind = {
    id: 'weight',
    resource: 'weight-records',
    getTitle: (): string => m.health_weight(),
    fields: [
        {
            name: 'weightKg',
            getLabel: (): string => m.health_field_weight(),
            type: 'decimal',
            isRequired: true,
        },
        eventDateField('measuredDate', (): string => m.health_field_measured_date()),
    ],
    readOnlyFields: [],
    transitions: [],
    summarize: (record: HealthRecord, locale: string): RecordSummary => ({
        title: m.health_weight_value({ weight: record.weightKg ?? '' }),
        details: [
            {
                label: m.health_field_measured_date(),
                value: describeDate(record.measuredDate, locale),
            },
        ],
    }),
};
