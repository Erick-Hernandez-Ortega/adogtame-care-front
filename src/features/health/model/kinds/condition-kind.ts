import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { NOTES_FIELD, nameField, optionalDateField } from '../common-fields';
import { describeDate } from '../describe-date';
import { getConditionStatusLabel } from '../get-status-label';
import type { HealthRecord } from '../health-record';
import type { RecordKind, RecordSummary } from '../record-kind';

export const CONDITION_KIND: RecordKind = {
    id: 'conditions',
    resource: 'medical-conditions',
    getTitle: (): string => m.health_conditions(),
    fields: [
        nameField('name', (): string => m.health_field_condition()),
        optionalDateField('diagnosedDate', (): string => m.health_field_diagnosed_date(), true),
        NOTES_FIELD,
    ],
    readOnlyFields: ['status', 'resolvedDate'],
    transitions: [
        {
            id: 'resolve',
            getLabel: (): string => m.health_resolve(),
            fields: [
                {
                    ...optionalDateField(
                        'resolvedDate',
                        (): string => m.health_field_resolved_date(),
                        true,
                    ),
                    getDefault: getCurrentUtcDate,
                },
            ],
            isAvailable: (record: HealthRecord): boolean => record.status === 'ACTIVE',
        },
        {
            id: 'reopen',
            getLabel: (): string => m.health_reopen(),
            fields: [],
            isAvailable: (record: HealthRecord): boolean => record.status === 'RESOLVED',
        },
    ],
    summarize: (record: HealthRecord, locale: string): RecordSummary => ({
        title: record.name ?? '',
        status: getConditionStatusLabel(record.status),
        details: [
            {
                label: m.health_field_diagnosed_date(),
                value: describeDate(record.diagnosedDate, locale),
            },
            {
                label: m.health_field_resolved_date(),
                value: describeDate(record.resolvedDate, locale),
            },
            { label: m.health_field_notes(), value: record.notes },
        ],
    }),
};
