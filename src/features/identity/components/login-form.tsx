import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { type LoginForm as LoginFormState, useLoginForm } from '../hooks/use-login-form';
import { EmailField } from './email-field';
import { PasswordField } from './password-field';

export function LoginForm(): ReactElement {
    const form: LoginFormState = useLoginForm();

    return (
        <form method="post" noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-4">
            <EmailField error={form.fieldErrors.email} />
            <PasswordField error={form.fieldErrors.password} />
            {form.errorMessage !== null && (
                <p
                    role="alert"
                    className="bg-destructive/10 text-destructive rounded-xl px-4 py-3 text-sm"
                >
                    {form.errorMessage}
                </p>
            )}
            <Button type="submit" size="lg" disabled={!form.isReady || form.isSubmitting}>
                {form.isSubmitting ? m.identity_logging_in() : m.log_in()}
            </Button>
        </form>
    );
}
