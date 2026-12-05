import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { PetSummary } from '../contracts/pet.contract';
import { matchesPetSearch } from './matches-pet-search';

const PET: PetSummary = {
    id: 'p1',
    name: 'Ágata',
    species: 'CAT',
    breed: { name: 'Siamés', kind: 'CUSTOM' },
    sex: 'FEMALE',
    role: 'OWNER',
    status: 'ACTIVE',
};

describe('matchesPetSearch', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'es');
    });

    it('ignores case, accents and the order of words', (): void => {
        for (const search of ['', 'agata', 'SIAMES', 'gato', 'siam ága']) {
            expect(matchesPetSearch(PET, search)).toBe(true);
        }
    });

    it('wants every word', (): void => {
        expect(matchesPetSearch(PET, 'agata perro')).toBe(false);
    });
});
