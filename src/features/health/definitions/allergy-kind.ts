import type { Choice } from '@/shared/adogtame-care-ui/choice-group/choice.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import { findLabel, getCategoryOptions, getSeverityOptions } from '../messages/get-allergy-options';
import type { RecordField, RecordKind, RecordSummary } from '../types/record-kind.types';
import { NOTES_FIELD, nameField } from './common-fields';

function choiceField(
    name: string,
    getLabel: () => string,
    getOptions: () => Choice[],
): RecordField {
    return {
        name,
        getLabel,
        getOptions,
        type: 'choice',
        isRequired: true,
    };
}

export const ALLERGY_KIND: RecordKind = {
    id: 'allergies',
    resource: 'allergies',
    getTitle: (): string => m.health_allergies(),
    fields: [
        nameField('allergen', (): string => m.health_field_allergen()),
        choiceField('category', (): string => m.health_field_category(), getCategoryOptions),
        {
            ...choiceField('severity', (): string => m.health_field_severity(), getSeverityOptions),
            getDefault: (): string => 'UNKNOWN',
        },
        NOTES_FIELD,
    ],
    readOnlyFields: [],
    isCurrent: (): boolean => true,
    transitions: [],
    summarize: (record: HealthRecord): RecordSummary => ({
        title: record.allergen ?? '',
        details: [
            {
                label: m.health_field_category(),
                value: findLabel(getCategoryOptions(), record.category),
            },
            {
                label: m.health_field_severity(),
                value: findLabel(getSeverityOptions(), record.severity),
            },
            { label: m.health_field_notes(), value: record.notes },
        ],
    }),
};
