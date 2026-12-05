import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { PublicLayout } from '@/app/layouts/public-layout';
import { ENV } from '@/env';
import { getSession } from '@/features/identity/api/get-session';
import type { Session } from '@/features/identity/types/auth-result.types';
import { LandingPage } from '@/features/landing/components/landing-page';
import { buildLandingHead } from '@/features/landing/seo/build-landing-head';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import type { PageHead } from '@/shared/seo/types/page-head.types';

export const Route = createFileRoute('/')({
    // In `beforeLoad` and not in a loader, so the session is never served from cache.
    beforeLoad: async (): Promise<{ session: Session }> => ({ session: await getSession() }),
    head: (): PageHead => buildLandingHead({ siteUrl: ENV.SITE_URL, locale: getLocale() }),
    component: HomePage,
});

function HomePage(): ReactElement {
    const { session } = Route.useRouteContext();

    return (
        <PublicLayout isAuthenticated={session.isAuthenticated}>
            <LandingPage />
        </PublicLayout>
    );
}
