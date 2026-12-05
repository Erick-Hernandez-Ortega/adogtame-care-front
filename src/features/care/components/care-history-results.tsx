import type { ReactElement } from 'react';

import { MAXIMUM_LISTED_ITEMS } from '@/shared/api/constants/pagination.constants';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { SharedHistory } from '../types/care-view.types';
import { CareHistoryList } from './care-history-list';

interface CareHistoryResultsProps {
    history: SharedHistory;
    isFiltered: boolean;
}

export function CareHistoryResults({ history, isFiltered }: CareHistoryResultsProps): ReactElement {
    if (history.entries.length === 0) {
        return (
            <p className="bg-card text-muted-foreground rounded-2xl border p-8 text-center text-sm">
                {isFiltered ? m.care_history_no_matches() : m.care_history_empty()}
            </p>
        );
    }

    return (
        <>
            {history.isTruncated && (
                <p role="status" className="bg-highlight-soft rounded-xl p-3 text-sm">
                    {m.care_history_truncated({ count: MAXIMUM_LISTED_ITEMS })}
                </p>
            )}
            <CareHistoryList entries={history.entries} />
        </>
    );
}
