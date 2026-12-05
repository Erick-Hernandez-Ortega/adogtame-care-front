import { type ReactElement, useState } from 'react';

import { DateField } from '@/shared/adogtame-care-ui/date-field/date-field';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import { TextareaField } from '@/shared/adogtame-care-ui/textarea-field/textarea-field';
import { toCivilDate } from '@/shared/date/civil-date';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { useActivityForm } from '../hooks/use-activity-form';
import type { ActivityFormOptions, ActivityFormState } from '../types/care-form.types';
import { FormButtons } from './form-buttons';

/** Records that a routine was done. Only rendered after a click, so "now" is the browser's. */
export function ActivityForm(props: ActivityFormOptions): ReactElement {
    const form: ActivityFormState = useActivityForm(props);
    const [openedAt] = useState<Date>((): Date => new Date());
    const today: string = toCivilDate(openedAt);

    return (
        <form method="post" noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-4">
            <DateField
                name="date"
                label={m.care_field_done_date()}
                defaultValue={today}
                maximumDate={today}
                error={form.fieldErrors.date}
            />
            <TextField
                name="time"
                type="time"
                label={m.care_field_done_time()}
                defaultValue={openedAt.toTimeString().slice(0, 5)}
                error={form.fieldErrors.time}
            />
            <TextareaField
                name="notes"
                label={m.optional_field({ label: m.health_field_notes() })}
                maxLength={2000}
            />
            <FormError message={form.errorMessage} />
            <FormButtons
                submitLabel={m.care_save_activity()}
                isReady={form.isReady}
                isPending={form.isPending}
                onCancel={props.onDone}
            />
        </form>
    );
}
