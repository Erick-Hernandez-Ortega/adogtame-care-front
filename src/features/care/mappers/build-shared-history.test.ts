import { describe, expect, it } from 'vitest';

import type { PetGroup } from '@/shared/api/types/pet-group.types';

import type { CareHistory, CareHistoryEntry, SharedHistory } from '../types/care-view.types';
import { buildSharedHistory } from './build-shared-history';

function buildGroup(
    name: string,
    completedAt: string,
    isTruncated: boolean,
): PetGroup<CareHistory> {
    const entry: CareHistoryEntry = {
        id: name,
        routineId: 'routine',
        routineTitle: 'Walk',
        completedAt,
        timezone: 'UTC',
        localDay: completedAt.slice(0, 10),
        notes: null,
    };

    return { pet: { id: name, name }, data: { entries: [entry], routines: [], isTruncated } };
}

describe('buildSharedHistory', (): void => {
    it('mixes the pets, newest first, and says whose each record is', (): void => {
        const history: SharedHistory = buildSharedHistory([
            buildGroup('Luna', '2026-12-01T08:00:00.000Z', false),
            buildGroup('Toby', '2026-12-03T08:00:00.000Z', true),
        ]);

        expect(history.entries.map((entry): string | undefined => entry.petName)).toEqual([
            'Toby',
            'Luna',
        ]);
        expect(history.isTruncated).toBe(true);
    });
});
