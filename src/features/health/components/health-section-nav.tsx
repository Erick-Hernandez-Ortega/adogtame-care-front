import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import {
    ACTIVE_SECTION_LINK_CLASSES,
    SECTION_LINK_CLASSES,
} from '@/shared/adogtame-care-ui/section-nav/section-nav.classes';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { HEALTH_KINDS } from '../definitions/health-kinds';
import type { RecordKind } from '../types/record-kind.types';

export function HealthSectionNav({ petId }: { petId: string }): ReactElement {
    return (
        <nav aria-label={m.health_sections()} className="flex flex-wrap gap-2">
            {Object.values(HEALTH_KINDS).map(
                (kind: RecordKind): ReactElement => (
                    <Link
                        key={kind.id}
                        to="/pets/$petId/health/$kind"
                        params={{ petId, kind: kind.id }}
                        className={SECTION_LINK_CLASSES}
                        activeProps={{ className: ACTIVE_SECTION_LINK_CLASSES }}
                    >
                        {kind.getTitle()}
                    </Link>
                ),
            )}
        </nav>
    );
}
