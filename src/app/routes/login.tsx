import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { redirectWhenAuthenticated } from '@/app/guards/redirect-when-authenticated';
import { AuthLayout } from '@/app/layouts/auth-layout';
import { LoginPage } from '@/features/identity/components/login-page';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/login')({
    beforeLoad: redirectWhenAuthenticated,
    head: () => ({
        meta: [
            { title: m.identity_login_meta_title() },
            { name: 'description', content: m.identity_login_description() },
            { name: 'robots', content: 'noindex, follow' },
        ],
    }),
    component: LoginRoute,
});

function LoginRoute(): ReactElement {
    return (
        <AuthLayout>
            <LoginPage />
        </AuthLayout>
    );
}
