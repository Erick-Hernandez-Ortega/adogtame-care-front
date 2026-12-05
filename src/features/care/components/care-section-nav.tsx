import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';

const CLASSES: string = 'bg-card rounded-full border px-4 py-1.5 text-sm font-medium';

const ACTIVE_CLASSES: string = 'border-primary! bg-secondary! text-primary';

export function CareSectionNav({ petId }: { petId: string }): ReactElement {
    return (
        <nav aria-label={m.care_sections()} className="flex flex-wrap gap-2">
            <Link
                to="/pets/$petId/care"
                params={{ petId }}
                activeOptions={{ exact: true }}
                className={CLASSES}
                activeProps={{ className: ACTIVE_CLASSES }}
            >
                {m.care_routines()}
            </Link>
            <Link
                to="/pets/$petId/care/history"
                params={{ petId }}
                className={CLASSES}
                activeProps={{ className: ACTIVE_CLASSES }}
            >
                {m.care_history()}
            </Link>
        </nav>
    );
}
