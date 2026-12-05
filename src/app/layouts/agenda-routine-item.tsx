import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import type { RoutineEntry } from '@/app/types/agenda.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface AgendaRoutineItemProps {
    entry: RoutineEntry;
    /** What is said about its counts, which depends on the span they cover. */
    progress: string;
}

export function AgendaRoutineItem({ entry, progress }: AgendaRoutineItemProps): ReactElement {
    const times: string = entry.times.join(', ');

    return (
        <li className="flex flex-col items-start py-3 first:pt-0 last:pb-0">
            <span className="text-sm font-semibold break-words">{entry.title}</span>
            <Link
                to="/pets/$petId/care"
                params={{ petId: entry.petId }}
                className="text-primary text-sm font-medium"
            >
                {entry.petName}
            </Link>
            <span className="text-muted-foreground text-xs">
                {progress}
                {times !== '' && ` · ${m.care_pending_times({ times })}`}
            </span>
        </li>
    );
}
