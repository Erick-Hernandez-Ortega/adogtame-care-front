import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { ApiResult } from '@/shared/api/types/api-result.types';
import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { SavedPet } from '../contracts/pet.contract';
import { PetRegistrationForm } from './pet-registration-form';

const mocks = vi.hoisted(() => ({
    registerPet: vi.fn(),
    navigate: vi.fn(),
    clearCache: vi.fn(),
    invalidate: vi.fn(),
}));

vi.mock('../api/register-pet', () => ({ registerPet: mocks.registerPet }));

vi.mock('@tanstack/react-query', () => ({
    useQueryClient: (): { clear: () => void; invalidateQueries: () => Promise<void> } => ({
        clear: vi.fn(),
        invalidateQueries: async (): Promise<void> => undefined,
    }),
}));

vi.mock('@tanstack/react-router', () => ({
    // biome-ignore lint/style/useNamingConvention: mirrors the mocked export.
    Link: ({ to, children }: { to: string; children: ReactNode }): ReactElement => (
        <a href={to}>{children}</a>
    ),
    useHydrated: (): boolean => true,
    useRouter: (): Omit<typeof mocks, 'registerPet'> => mocks,
}));

function fill(label: string, value: string): void {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function submit(): void {
    fireEvent.click(screen.getByRole('button', { name: 'Save pet' }));
}

function submitCompleteForm(): void {
    fill('Name', 'Luna');
    fireEvent.click(screen.getByRole('radio', { name: 'Dog' }));
    fill('Breed', 'Golden Retriever');
    fireEvent.click(screen.getByRole('button', { name: /^Birth date/ }));
    // The first day of the current month is always selectable.
    fireEvent.click(screen.getAllByRole('button', { name: / 1st, / })[0] as HTMLElement);
    submit();
}

describe('PetRegistrationForm', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
        mocks.registerPet.mockReset();
        mocks.navigate.mockReset();
    });

    it('explains the missing fields without calling the server', (): void => {
        render(<PetRegistrationForm />);

        submit();

        expect(screen.getByText('Enter a name.')).toBeDefined();
        expect(screen.getByText('Choose a species.')).toBeDefined();
        expect(mocks.registerPet).not.toHaveBeenCalled();
    });

    it('sends the pet and returns to the dashboard', async (): Promise<void> => {
        mocks.registerPet.mockResolvedValue({
            isSuccessful: true,
            data: { id: '1', name: 'Luna' },
        } satisfies ApiResult<SavedPet>);
        render(<PetRegistrationForm />);

        submitCompleteForm();

        await waitFor((): void => {
            expect(mocks.navigate).toHaveBeenCalledWith({ to: '/dashboard' });
        });
        expect(mocks.registerPet).toHaveBeenCalledWith({
            data: expect.objectContaining({ name: 'Luna', species: 'DOG', sex: 'UNKNOWN' }),
        });
    });

    it('goes to login when the session ended', async (): Promise<void> => {
        mocks.registerPet.mockResolvedValue({
            isSuccessful: false,
            errorCode: 'UNAUTHENTICATED',
        } satisfies ApiResult<SavedPet>);
        render(<PetRegistrationForm />);

        submitCompleteForm();

        await waitFor((): void => {
            expect(mocks.navigate).toHaveBeenCalledWith({ to: '/login' });
        });
    });
});
