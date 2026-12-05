import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import { Card } from '@/shared/adogtame-care-ui/card/card';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { m } from '@/shared/i18n/paraglide/messages.js';

import {
    type PetRegistrationFormState,
    usePetRegistrationForm,
} from '../hooks/use-pet-registration-form';
import { getCurrentUtcDate } from '../model/get-current-utc-date';
import { PetBirthFields } from './pet-birth-fields';
import { PetExtraFields } from './pet-extra-fields';
import { PetIdentityFields } from './pet-identity-fields';

export function PetRegistrationForm(): ReactElement {
    const form: PetRegistrationFormState = usePetRegistrationForm();

    return (
        <Card>
            <Card.Content>
                <form
                    method="post"
                    noValidate
                    onSubmit={form.handleSubmit}
                    className="flex flex-col gap-5"
                >
                    <PetIdentityFields errors={form.fieldErrors} />
                    <PetBirthFields
                        error={form.fieldErrors.birthDate}
                        maximumDate={form.isReady ? getCurrentUtcDate() : undefined}
                    />
                    <PetExtraFields />
                    <FormError message={form.errorMessage} />
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Link to="/dashboard" className={buttonVariants({ variant: 'outline' })}>
                            {m.cancel()}
                        </Link>
                        <Button type="submit" disabled={!form.isReady || form.isSubmitting}>
                            {form.isSubmitting ? m.pet_saving() : m.pet_save()}
                        </Button>
                    </div>
                </form>
            </Card.Content>
        </Card>
    );
}
