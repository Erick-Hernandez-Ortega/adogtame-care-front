import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { redirectWhenAuthenticated } from '@/app/guards/redirect-when-authenticated';
import { AuthLayout } from '@/app/layouts/auth-layout';
import { RegistrationPage } from '@/features/identity/components/registration-page';
import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/register')({
    beforeLoad: redirectWhenAuthenticated,
    head: () => ({
        meta: [
            { title: m.identity_registration_meta_title() },
            { name: 'description', content: m.identity_registration_description() },
            { name: 'robots', content: 'noindex, follow' },
        ],
    }),
    component: RegisterRoute,
});

function RegisterRoute(): ReactElement {
    return (
        <AuthLayout>
            <RegistrationPage />
        </AuthLayout>
    );
}
