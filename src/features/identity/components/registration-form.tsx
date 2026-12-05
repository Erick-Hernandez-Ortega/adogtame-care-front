import { type ReactElement, useState } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { useRegistrationForm } from '../hooks/use-registration-form';
import type { RegistrationFormState } from '../types/credentials-form.types';
import { meetsPasswordPolicy } from '../validations/meets-password-policy';
import { AccountCreatedNotice } from './account-created-notice';
import { EmailField } from './email-field';
import { PasswordField } from './password-field';
import { PasswordRequirement } from './password-requirement';

export function RegistrationForm({
    returnPath,
}: {
    returnPath?: string | undefined;
}): ReactElement {
    const form: RegistrationFormState = useRegistrationForm(returnPath);
    const [password, setPassword] = useState<string>('');
    const isPasswordRejected: boolean =
        form.fieldErrors.password !== undefined && !meetsPasswordPolicy(password);

    if (form.isAwaitingLogin) {
        return <AccountCreatedNotice returnPath={returnPath} />;
    }

    return (
        <form method="post" noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-4">
            <EmailField error={form.fieldErrors.email} />
            <PasswordField
                autoComplete="new-password"
                error={undefined}
                isInvalid={isPasswordRejected}
                hintId="password-requirement"
                onValueChange={setPassword}
            />
            <PasswordRequirement
                id="password-requirement"
                password={password}
                isRejected={isPasswordRejected}
            />
            <FormError message={form.errorMessage} />
            <Button type="submit" size="lg" disabled={!form.isReady || form.isSubmitting}>
                {form.isSubmitting ? m.identity_creating_account() : m.sign_up()}
            </Button>
        </form>
    );
}
