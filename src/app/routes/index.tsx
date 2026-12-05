import { createFileRoute } from '@tanstack/react-router';
import type { ReactElement } from 'react';

export const Route = createFileRoute('/')({
    component: HomePage,
});

function HomePage(): ReactElement {
    return (
        <main className="container mx-auto max-w-3xl px-4 py-8">
            <h1 className="text-2xl font-medium">Adogtame Care</h1>
        </main>
    );
}
