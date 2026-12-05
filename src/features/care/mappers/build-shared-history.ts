import type { PetGroup } from '@/shared/api/types/pet-group.types';

import type { CareHistory, CareHistoryEntry, SharedHistory } from '../types/care-view.types';

/** The histories of several pets as one, newest first. */
export function buildSharedHistory(groups: PetGroup<CareHistory>[]): SharedHistory {
    const entries: CareHistoryEntry[] = groups
        .flatMap(({ pet, data }: PetGroup<CareHistory>): CareHistoryEntry[] =>
            data.entries.map(
                (entry: CareHistoryEntry): CareHistoryEntry => ({ ...entry, petName: pet.name }),
            ),
        )
        .sort(
            (first: CareHistoryEntry, second: CareHistoryEntry): number =>
                Date.parse(second.completedAt) - Date.parse(first.completedAt),
        );

    return {
        entries,
        isTruncated: groups.some(({ data }: PetGroup<CareHistory>): boolean => data.isTruncated),
    };
}
