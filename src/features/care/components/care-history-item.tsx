import type { ReactElement } from 'react';

import { getLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { CareHistoryEntry } from '../types/care-view.types';
import { formatCompletion } from '../utils/format-completion';

export function CareHistoryItem({ entry }: { entry: CareHistoryEntry }): ReactElement {
    return (
        <li className="flex flex-col py-3 first:pt-0 last:pb-0">
            <span className="text-sm font-medium break-words">
                {entry.petName ? `${entry.routineTitle} · ${entry.petName}` : entry.routineTitle}
            </span>
            <time dateTime={entry.completedAt} className="text-muted-foreground text-xs">
                {formatCompletion(entry.completedAt, entry.timezone, getLocale())}
            </time>
            {entry.notes && <p className="mt-1 text-sm whitespace-pre-line">{entry.notes}</p>}
        </li>
    );
}
