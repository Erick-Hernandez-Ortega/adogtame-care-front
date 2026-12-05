import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import { AuthCard } from './auth-card';
import { AuthSwitch } from './auth-switch';
import { LoginForm } from './login-form';

export function LoginPage(): ReactElement {
    return (
        <AuthCard title={m.identity_login_title()} description={m.identity_login_description()}>
            <LoginForm />
            <AuthSwitch question={m.identity_no_account()} to="/register" action={m.sign_up()} />
        </AuthCard>
    );
}
