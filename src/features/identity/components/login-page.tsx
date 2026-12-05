import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

import { AuthCard } from './auth-card';
import { LoginForm } from './login-form';

export function LoginPage(): ReactElement {
    return (
        <AuthCard title={m.identity_login_title()} description={m.identity_login_description()}>
            <LoginForm />
            <p className="text-muted-foreground text-center text-sm">
                {m.identity_no_account()}{' '}
                <a href="/register" className="text-primary font-semibold hover:underline">
                    {m.sign_up()}
                </a>
            </p>
        </AuthCard>
    );
}
