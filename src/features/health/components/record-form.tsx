import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { HealthRecord } from '../contracts/health-record.contract';
import { useRecordForm } from '../hooks/use-record-form';
import type { RecordFormOptions, RecordFormState } from '../types/record-form.types';
import type { RecordField } from '../types/record-kind.types';
import { RecordFieldControl } from './record-field-control';

interface RecordFormProps extends RecordFormOptions {
    /** Record being corrected. Absent when creating or changing state. */
    record?: HealthRecord | undefined;
    title: string;
    submitLabel: string;
}

export function RecordForm(props: RecordFormProps): ReactElement {
    const form: RecordFormState = useRecordForm(props);

    return (
        <form method="post" noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-4">
            <h3 className="text-base font-semibold">{props.title}</h3>
            {props.fields.map(
                (field: RecordField): ReactElement => (
                    <RecordFieldControl
                        key={field.name}
                        field={field}
                        defaultValue={
                            props.record
                                ? (props.record[field.name] ?? '')
                                : (field.getDefault?.() ?? '')
                        }
                        error={form.fieldErrors[field.name]}
                    />
                ),
            )}
            <FormError message={form.errorMessage} />
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Button variant="outline" onClick={props.onDone}>
                    {m.cancel()}
                </Button>
                <Button type="submit" disabled={!form.isReady || form.isPending}>
                    {form.isPending ? m.saving() : props.submitLabel}
                </Button>
            </div>
        </form>
    );
}
