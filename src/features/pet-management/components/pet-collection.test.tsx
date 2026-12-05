import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { PetCollection } from './pet-collection';

const mocks = vi.hoisted(() => ({ invalidate: vi.fn() }));

vi.mock('@tanstack/react-router', () => ({
    useRouter: (): { invalidate: typeof mocks.invalidate } => ({ invalidate: mocks.invalidate }),
}));

describe('PetCollection', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
    });

    it('lists each pet with species, breed and shared role', (): void => {
        render(
            <PetCollection
                result={{
                    isSuccessful: true,
                    pets: [
                        {
                            id: '1',
                            name: 'Michi',
                            species: 'CAT',
                            breed: { name: 'Tabby', kind: 'CUSTOM' },
                            sex: 'MALE',
                            role: 'COLLABORATOR',
                            status: 'ACTIVE',
                        },
                    ],
                }}
            />,
        );

        expect(screen.getByRole('heading', { name: 'Michi' })).toBeDefined();
        expect(screen.getByText('Cat • Tabby')).toBeDefined();
        expect(screen.getByText('Collaborator')).toBeDefined();
    });

    it('explains an empty account', (): void => {
        render(<PetCollection result={{ isSuccessful: true, pets: [] }} />);

        expect(screen.getByText('You have no pets yet')).toBeDefined();
    });

    it('offers to retry after a failure', (): void => {
        render(<PetCollection result={{ isSuccessful: false, errorCode: 'NETWORK_ERROR' }} />);

        fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

        expect(mocks.invalidate).toHaveBeenCalled();
    });
});
