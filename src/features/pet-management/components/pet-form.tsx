import type { ReactElement, ReactNode } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { Card } from '@/shared/adogtame-care-ui/card/card';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { getCurrentUtcDate } from '@/shared/date/get-current-utc-date';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { type PetFormOptions, type PetFormState, usePetForm } from '../hooks/use-pet-form';
import type { PetFormValues } from '../model/parse-pet-form';
import { PetBirthFields } from './pet-birth-fields';
import { PetExtraFields } from './pet-extra-fields';
import { PetIdentityFields } from './pet-identity-fields';

interface PetFormProps<Saved> extends PetFormOptions<Saved> {
    defaults?: PetFormValues;
    submitLabel: string;
    cancel: ReactNode;
}

export function PetForm<Saved>(props: PetFormProps<Saved>): ReactElement {
    const form: PetFormState = usePetForm(props);
    const defaults: PetFormValues = props.defaults ?? {};

    return (
        <Card>
            <Card.Content>
                <form
                    method="post"
                    noValidate
                    onSubmit={form.handleSubmit}
                    className="flex flex-col gap-5"
                >
                    <PetIdentityFields errors={form.fieldErrors} defaults={defaults} />
                    <PetBirthFields
                        error={form.fieldErrors.birthDate}
                        maximumDate={form.isReady ? getCurrentUtcDate() : undefined}
                        defaults={defaults}
                    />
                    <PetExtraFields defaults={defaults} />
                    <FormError message={form.errorMessage} />
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        {props.cancel}
                        <Button type="submit" disabled={!form.isReady || form.isPending}>
                            {form.isPending ? m.saving() : props.submitLabel}
                        </Button>
                    </div>
                </form>
            </Card.Content>
        </Card>
    );
}
