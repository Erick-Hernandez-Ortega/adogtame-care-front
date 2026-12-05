import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import type { LoginResult } from '../types/auth-result.types';
import { LoginForm } from './login-form';

const mocks = vi.hoisted(() => ({ logIn: vi.fn(), navigate: vi.fn(), clearCache: vi.fn() }));

vi.mock('../api/log-in', () => ({ logIn: mocks.logIn }));

vi.mock('@tanstack/react-query', () => ({
    useQueryClient: (): { clear: () => void } => ({ clear: vi.fn() }),
}));

vi.mock('@tanstack/react-router', () => ({
    useHydrated: (): boolean => true,
    useRouter: (): Pick<typeof mocks, 'navigate' | 'clearCache'> => mocks,
}));

function fill(label: string, value: string): void {
    fireEvent.change(screen.getByLabelText(label, { selector: 'input' }), { target: { value } });
}

function submit(): void {
    fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
}

describe('LoginForm', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'en');
        mocks.logIn.mockReset();
        mocks.navigate.mockReset();
    });

    it('explains what is missing without calling the server', (): void => {
        render(<LoginForm />);

        submit();

        expect(screen.getByText('Enter your email.')).toBeDefined();
        expect(screen.getByText('Enter your password.')).toBeDefined();
        expect(mocks.logIn).not.toHaveBeenCalled();
    });

    it('goes home after a successful login', async (): Promise<void> => {
        mocks.logIn.mockResolvedValue({ isSuccessful: true } satisfies LoginResult);
        render(<LoginForm />);

        fill('Email', ' ana@example.test ');
        fill('Password', 'a long password');
        submit();

        await waitFor((): void => {
            expect(mocks.navigate).toHaveBeenCalledWith({ to: '/dashboard', replace: true });
        });
        expect(mocks.logIn).toHaveBeenCalledWith({
            data: { email: 'ana@example.test', password: 'a long password' },
        });
    });

    it('announces rejected credentials', async (): Promise<void> => {
        mocks.logIn.mockResolvedValue({
            isSuccessful: false,
            errorCode: 'INVALID_CREDENTIALS',
        } satisfies LoginResult);
        render(<LoginForm />);

        fill('Email', 'ana@example.test');
        fill('Password', 'wrong');
        submit();

        expect((await screen.findByRole('alert')).textContent).toBe('Incorrect email or password.');
        expect(mocks.navigate).not.toHaveBeenCalled();
    });

    it('can reveal the password', (): void => {
        render(<LoginForm />);

        fireEvent.click(screen.getByRole('button', { name: 'Show password' }));

        expect(screen.getByLabelText('Password', { selector: 'input' }).getAttribute('type')).toBe(
            'text',
        );
    });
});
