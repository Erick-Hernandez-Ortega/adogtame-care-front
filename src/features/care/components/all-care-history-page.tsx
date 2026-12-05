import type { ReactElement, ReactNode } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { buildSharedHistory } from '../mappers/build-shared-history';
import type { CareHistory } from '../types/care-view.types';
import { AllCareHistoryLinks } from './all-care-history-links';
import { CareFrame } from './care-frame';
import { CareHistoryResults } from './care-history-results';

interface AllCareHistoryPageProps {
    groups: ApiResult<PetGroup<CareHistory>[]>;
    /** Shown when there is no active pet. */
    withoutPets: ReactNode;
}

export function AllCareHistoryPage(props: AllCareHistoryPageProps): ReactElement {
    const { groups, withoutPets }: AllCareHistoryPageProps = props;

    return (
        <CareFrame>
            {!groups.isSuccessful && <LoadError errorCode={groups.errorCode} />}
            {groups.isSuccessful && groups.data.length === 0 && withoutPets}
            {groups.isSuccessful && groups.data.length > 0 && (
                <section aria-labelledby="all-history-title" className="flex flex-col gap-4">
                    <h2 id="all-history-title" className="text-xl font-semibold">
                        {m.care_history_title()}
                    </h2>
                    <AllCareHistoryLinks pets={groups.data.map(({ pet }) => pet)} />
                    <CareHistoryResults
                        history={buildSharedHistory(groups.data)}
                        isFiltered={false}
                    />
                </section>
            )}
        </CareFrame>
    );
}
