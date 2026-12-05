import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { CareHistoryFilters as Filters } from '../contracts/care-inputs.contract';
import type { CareHistory } from '../types/care-view.types';
import { CareHistoryFilters } from './care-history-filters';
import { CareHistoryResults } from './care-history-results';
import { CareSectionNav } from './care-section-nav';

interface CareHistoryPageProps {
    petId: string;
    history: ApiResult<CareHistory>;
    filters: Filters;
}

export function CareHistoryPage(props: CareHistoryPageProps): ReactElement {
    const { petId, history, filters }: CareHistoryPageProps = props;
    const hasDates: boolean = filters.from !== undefined || filters.to !== undefined;
    const isFiltered: boolean = hasDates || filters.routineId !== undefined;

    return (
        <section aria-labelledby="history-title" className="flex max-w-2xl flex-col gap-4">
            <CareSectionNav petId={petId} />
            <h2 id="history-title" className="text-xl font-semibold">
                {hasDates ? m.care_history_title_period() : m.care_history_title()}
            </h2>
            {history.isSuccessful ? (
                <>
                    <CareHistoryFilters
                        // New filters mean new fields: the date pickers keep their own value.
                        key={`${filters.routineId}-${filters.from}-${filters.to}`}
                        petId={petId}
                        filters={filters}
                        routines={history.data.routines}
                        isFiltered={isFiltered}
                    />
                    <CareHistoryResults history={history.data} isFiltered={isFiltered} />
                </>
            ) : (
                <LoadError errorCode={history.errorCode} />
            )}
        </section>
    );
}
