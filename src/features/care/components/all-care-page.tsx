import type { ReactElement, ReactNode } from 'react';

import { LoadError } from '@/shared/adogtame-care-ui/load-error/load-error';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';

import type { RoutineProgress } from '../types/care-view.types';
import { CareFrame } from './care-frame';
import { PetRoutinesSection } from './pet-routines-section';

interface AllCarePageProps {
    groups: ApiResult<PetGroup<RoutineProgress[]>[]>;
    /** Shown when there is no active pet. */
    withoutPets: ReactNode;
}

export function AllCarePage({ groups, withoutPets }: AllCarePageProps): ReactElement {
    return (
        <CareFrame>
            {!groups.isSuccessful && <LoadError errorCode={groups.errorCode} />}
            {groups.isSuccessful && groups.data.length === 0 && withoutPets}
            {groups.isSuccessful &&
                groups.data.map(
                    (group: PetGroup<RoutineProgress[]>): ReactElement => (
                        <PetRoutinesSection key={group.pet.id} group={group} />
                    ),
                )}
        </CareFrame>
    );
}
