import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import { AuthCard } from './auth-card';
import { AuthSwitch } from './auth-switch';
import { RegistrationForm } from './registration-form';

export function RegistrationPage(): ReactElement {
    return (
        <AuthCard
            title={m.identity_registration_title()}
            description={m.identity_registration_description()}
        >
            <RegistrationForm />
            <AuthSwitch question={m.identity_has_account()} to="/login" action={m.log_in()} />
        </AuthCard>
    );
}
