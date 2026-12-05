import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { PublicLayout } from '@/app/layouts/public-layout';
import { ENV } from '@/env';
import { LandingPage } from '@/features/landing/components/landing-page';
import { buildLandingHead } from '@/features/landing/model/build-landing-head';
import { getLocale } from '@/shared/i18n/paraglide/runtime.js';
import type { PageHead } from '@/shared/seo/build-page-head';

export const Route = createFileRoute('/')({
    head: (): PageHead => buildLandingHead({ siteUrl: ENV.SITE_URL, locale: getLocale() }),
    component: HomePage,
});

function HomePage(): ReactElement {
    return (
        <PublicLayout>
            <LandingPage />
        </PublicLayout>
    );
}
