import { createFileRoute, redirect } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { AuthLayout } from '@/app/layouts/auth-layout';
import { getSession, type Session } from '@/features/identity/api/get-session';
import { LoginPage } from '@/features/identity/components/login-page';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/login')({
    beforeLoad: async (): Promise<void> => {
        const session: Session = await getSession();

        if (session.isAuthenticated) {
            throw redirect({ to: '/' });
        }
    },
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
