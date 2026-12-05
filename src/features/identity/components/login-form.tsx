import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { useLoginForm } from '../hooks/use-login-form';
import type { CredentialsFormState } from '../types/credentials-form.types';
import { EmailField } from './email-field';
import { PasswordField } from './password-field';

export function LoginForm({ returnPath }: { returnPath?: string | undefined }): ReactElement {
    const form: CredentialsFormState = useLoginForm(returnPath);

    return (
        <form method="post" noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-4">
            <EmailField error={form.fieldErrors.email} />
            <PasswordField autoComplete="current-password" error={form.fieldErrors.password} />
            <FormError message={form.errorMessage} />
            <Button type="submit" size="lg" disabled={!form.isReady || form.isSubmitting}>
                {form.isSubmitting ? m.identity_logging_in() : m.log_in()}
            </Button>
        </form>
    );
}
