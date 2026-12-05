import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import type { PetGroup } from '@/shared/api/types/pet-group.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import type { PetRoutine, RoutineProgress } from '../types/care-view.types';
import { RoutineCheckList } from './routine-check-list';

/** The routines of one pet, among those of every pet. */
export function PetRoutinesSection({
    group,
}: {
    group: PetGroup<RoutineProgress[]>;
}): ReactElement {
    const { pet, data }: PetGroup<RoutineProgress[]> = group;
    const titleId: string = `care-of-${pet.id}`;

    return (
        <section aria-labelledby={titleId} className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={titleId} className="text-xl font-semibold break-words">
                    {pet.name}
                </h2>
                <Link
                    to="/pets/$petId/care"
                    params={{ petId: pet.id }}
                    className="text-primary text-sm font-medium"
                >
                    {m.care_all_manage({ pet: pet.name })}
                </Link>
            </div>
            {data.length === 0 ? (
                <p className="bg-card text-muted-foreground rounded-2xl border p-6 text-center text-sm">
                    {m.care_all_no_routines()}
                </p>
            ) : (
                <RoutineCheckList
                    items={data.map(
                        (progress: RoutineProgress): PetRoutine => ({ petId: pet.id, progress }),
                    )}
                    pets={[pet]}
                    isPetHidden
                />
            )}
        </section>
    );
}
