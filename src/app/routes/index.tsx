import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { PublicLayout } from '@/app/layouts/public-layout';
import { LandingPage } from '@/features/landing/components/landing-page';

export const Route = createFileRoute('/')({
    component: HomePage,
});

function HomePage(): ReactElement {
    return (
        <PublicLayout>
            <LandingPage />
        </PublicLayout>
    );
}
