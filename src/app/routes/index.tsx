import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

export const Route = createFileRoute('/')({
    component: HomePage,
});

function HomePage(): ReactElement {
    return (
        <main className="container mx-auto max-w-3xl px-4 py-8">
            <h1 className="text-2xl font-medium">{m.app_name()}</h1>
            <p className="text-muted-foreground mt-2">{m.app_tagline()}</p>
        </main>
    );
}
