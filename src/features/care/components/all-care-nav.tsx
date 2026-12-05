import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import {
    ACTIVE_SECTION_LINK_CLASSES,
    SECTION_LINK_CLASSES,
} from '@/shared/adogtame-care-ui/section-nav/section-nav.classes';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function AllCareNav(): ReactElement {
    return (
        <nav aria-label={m.care_sections()} className="flex flex-wrap gap-2">
            <Link
                to="/care"
                activeOptions={{ exact: true }}
                className={SECTION_LINK_CLASSES}
                activeProps={{ className: ACTIVE_SECTION_LINK_CLASSES }}
            >
                {m.care_routines()}
            </Link>
            <Link
                to="/care/history"
                className={SECTION_LINK_CLASSES}
                activeProps={{ className: ACTIVE_SECTION_LINK_CLASSES }}
            >
                {m.care_history()}
            </Link>
        </nav>
    );
}
