import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

export function AppHeader(): ReactElement {
    return (
        <header className="border-b">
            <nav className="flex gap-4 px-2 py-1 text-lg">
                <Link to="/">Home</Link>
            </nav>
        </header>
    );
}
