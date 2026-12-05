import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import type { RecordKind, RecordSummary } from '../types/record-kind.types';
import { describeDate } from '../utils/describe-date';
import { eventDateField } from './common-fields';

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
