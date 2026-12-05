import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { RegistrationResult } from '../types/auth-result.types';
import { RegistrationForm } from './registration-form';

const mocks = vi.hoisted(() => ({
    registerAccount: vi.fn(),
    navigate: vi.fn(),
    clearCache: vi.fn(),
}));

vi.mock('../api/register-account', () => ({ registerAccount: mocks.registerAccount }));

vi.mock('@tanstack/react-query', () => ({
    useQueryClient: (): { clear: () => void } => ({ clear: vi.fn() }),
}));

vi.mock('@tanstack/react-router', () => ({
    // biome-ignore lint/style/useNamingConvention: mirrors the mocked export.
    Link: ({ to, children }: { to: string; children: ReactNode }): ReactElement => (
        <a href={to}>{children}</a>
    ),
    useHydrated: (): boolean => true,
    useRouter: (): Pick<typeof mocks, 'navigate' | 'clearCache'> => mocks,
}));

function fill(label: string, value: string): void {
    fireEvent.change(screen.getByLabelText(label, { selector: 'input' }), { target: { value } });
}

function submitValidForm(): void {
    fill('Email', 'ana@example.test');
    fill('Password', 'a long password');
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));
}

describe('RegistrationForm', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
        mocks.registerAccount.mockReset();
        mocks.navigate.mockReset();
    });

    it('marks the password rule as met while typing', (): void => {
        render(<RegistrationForm />);
        expect(screen.queryByText('Requirement met')).toBeNull();

        fill('Password', 'a long password');

        expect(screen.getByText('Requirement met')).toBeDefined();
    });

    it('does not send a short password', (): void => {
        render(<RegistrationForm />);

        fill('Email', 'ana@example.test');
        fill('Password', 'short');
        fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

        expect(
            screen.getByLabelText('Password', { selector: 'input' }).getAttribute('aria-invalid'),
        ).toBe('true');
        expect(screen.getAllByText('Between 12 and 128 characters.')).toHaveLength(1);
        expect(mocks.registerAccount).not.toHaveBeenCalled();
    });

    it('goes home once the account has a session', async (): Promise<void> => {
        mocks.registerAccount.mockResolvedValue({
            isSuccessful: true,
            hasSession: true,
        } satisfies RegistrationResult);
        render(<RegistrationForm />);

        submitValidForm();

        await waitFor((): void => {
            expect(mocks.navigate).toHaveBeenCalledWith({ to: '/dashboard', replace: true });
        });
    });

    it('asks to log in when the account was created without session', async (): Promise<void> => {
        mocks.registerAccount.mockResolvedValue({
            isSuccessful: true,
            hasSession: false,
        } satisfies RegistrationResult);
        render(<RegistrationForm />);

        submitValidForm();

        expect((await screen.findByRole('status')).textContent).toContain('Your account is ready');
        expect(screen.getByRole('link', { name: 'Log in' }).getAttribute('href')).toBe('/login');
    });
});
