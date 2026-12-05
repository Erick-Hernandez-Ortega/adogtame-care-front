import type { ReactElement } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { DateField } from '@/shared/adogtame-care-ui/date-field/date-field';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { TextareaField } from '@/shared/adogtame-care-ui/textarea-field/textarea-field';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RecordField } from '../types/record-kind.types';

interface RecordFieldControlProps {
    field: RecordField;
    defaultValue: string;
    error: string | undefined;
}

export function RecordFieldControl(props: RecordFieldControlProps): ReactElement {
    const { field, defaultValue, error }: RecordFieldControlProps = props;
    const label: string = field.isRequired
        ? field.getLabel()
        : m.optional_field({ label: field.getLabel() });
    const shared = { name: field.name, label, defaultValue };

    if (field.type === 'choice') {
        return (
            <ChoiceGroup
                legend={label}
                name={field.name}
                options={field.getOptions?.() ?? []}
                defaultValue={defaultValue}
                {...(error === undefined ? {} : { error })}
            />
        );
    }

    if (field.type === 'date') {
        return (
            <DateField
                {...shared}
                error={error}
                isClearable={!field.isRequired}
                maximumDate={field.isPastOnly ? getCurrentUtcDate() : undefined}
            />
        );
    }

    if (field.type === 'multiline') {
        return <TextareaField {...shared} error={error} maxLength={field.maximumLength} />;
    }

    return (
        <TextField
            {...shared}
            error={error}
            maxLength={field.maximumLength}
            inputMode={field.type === 'decimal' ? 'decimal' : 'text'}
            autoComplete="off"
        />
    );
}
