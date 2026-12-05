import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { PetCollection } from './pet-collection';

const mocks = vi.hoisted(() => ({ invalidate: vi.fn() }));

vi.mock('@tanstack/react-router', () => ({
    // biome-ignore lint/style/useNamingConvention: mirrors the mocked export.
    Link: ({ to, children }: { to: string; children: ReactNode }): ReactElement => (
        <a href={to}>{children}</a>
    ),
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
                    data: [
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

    it('folds archived pets away from the active ones', (): void => {
        render(
            <PetCollection
                result={{
                    isSuccessful: true,
                    data: [
                        {
                            id: '2',
                            name: 'Rex',
                            species: 'DOG',
                            breed: { name: 'Mixed', kind: 'CUSTOM' },
                            sex: 'MALE',
                            role: 'OWNER',
                            status: 'ARCHIVED',
                        },
                    ],
                }}
            />,
        );

        expect(screen.getByText('You have no pets yet')).toBeDefined();
        expect(screen.getByText('Archived pets (1)').closest('details')?.open).toBe(false);
    });

    it('explains an empty account', (): void => {
        render(<PetCollection result={{ isSuccessful: true, data: [] }} />);

        expect(screen.getByText('You have no pets yet')).toBeDefined();
        expect(screen.getByRole('link', { name: 'Add pet' }).getAttribute('href')).toBe(
            '/pets/new',
        );
    });

    it('offers to retry after a failure', (): void => {
        render(<PetCollection result={{ isSuccessful: false, errorCode: 'NETWORK_ERROR' }} />);

        fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

        expect(mocks.invalidate).toHaveBeenCalled();
    });
});
