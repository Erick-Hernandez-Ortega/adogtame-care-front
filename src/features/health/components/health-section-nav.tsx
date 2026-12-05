import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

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
                        className="bg-card rounded-full border px-4 py-1.5 text-sm font-medium"
                        activeProps={{ className: 'border-primary! bg-secondary! text-primary' }}
                    >
                        {kind.getTitle()}
                    </Link>
                ),
            )}
        </nav>
    );
}
