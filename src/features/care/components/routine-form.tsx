import type { ReactElement } from 'react';

import { ChoiceGroup } from '@/shared/adogtame-care-ui/choice-group/choice-group';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { TextareaField } from '@/shared/adogtame-care-ui/textarea-field/textarea-field';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { useRoutineForm } from '../hooks/use-routine-form';
import { getTypeOptions } from '../messages/get-care-labels';
import type { RoutineFormOptions, RoutineFormState } from '../types/care-form.types';
import { FormButtons } from './form-buttons';
import { RoutineFrequencyFields } from './routine-frequency-fields';

export function RoutineForm(props: RoutineFormOptions): ReactElement {
    const form: RoutineFormState = useRoutineForm(props);
    const { routine }: RoutineFormOptions = props;

    return (
        <form method="post" noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-4">
            <h3 className="text-base font-semibold">
                {routine ? m.care_edit_routine() : m.care_new_routine()}
            </h3>
            <ChoiceGroup
                legend={m.care_field_type()}
                name="type"
                defaultValue={routine?.type ?? 'FEEDING'}
                options={getTypeOptions()}
            />
            <TextField
                name="title"
                label={m.care_field_title()}
                maxLength={255}
                defaultValue={routine?.title}
                error={form.fieldErrors.title}
            />
            <TextareaField
                name="instructions"
                label={m.optional_field({ label: m.care_field_instructions() })}
                maxLength={2000}
                defaultValue={routine?.instructions ?? ''}
            />
            <RoutineFrequencyFields frequency={routine?.frequency} errors={form.fieldErrors} />
            <FormError message={form.errorMessage} />
            <FormButtons
                submitLabel={m.care_save_routine()}
                isReady={form.isReady}
                isPending={form.isPending}
                onCancel={props.onDone}
            />
        </form>
    );
}
