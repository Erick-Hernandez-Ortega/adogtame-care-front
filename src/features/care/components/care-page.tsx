import type { ReactElement } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { RoutineProgress } from '../types/care-view.types';
import { CareSectionNav } from './care-section-nav';
import { RoutineList } from './routine-list';

interface CarePageProps {
    petId: string;
    routines: ApiResult<RoutineProgress[]>;
    isReadOnly: boolean;
}

export function CarePage({ petId, routines, isReadOnly }: CarePageProps): ReactElement {
    return (
        <section aria-labelledby="care-title" className="flex max-w-2xl flex-col gap-4">
            <CareSectionNav petId={petId} />
            <h2 id="care-title" className="text-xl font-semibold">
                {m.care_routines()}
            </h2>
            {routines.isSuccessful ? (
                <RoutineList
                    key={petId}
                    petId={petId}
                    routines={routines.data}
                    isReadOnly={isReadOnly}
                />
            ) : (
                <LoadError errorCode={routines.errorCode} />
            )}
        </section>
    );
}
