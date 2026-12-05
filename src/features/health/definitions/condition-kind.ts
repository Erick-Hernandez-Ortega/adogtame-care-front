import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import { getConditionStatusLabel } from '../messages/get-status-label';
import type { RecordKind, RecordSummary } from '../types/record-kind.types';
import { describeDate } from '../utils/describe-date';
import { NOTES_FIELD, nameField, optionalDateField } from './common-fields';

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
    isCurrent: (record: HealthRecord): boolean => record.status !== 'RESOLVED',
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
