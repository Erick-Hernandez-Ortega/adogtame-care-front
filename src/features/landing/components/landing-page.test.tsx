import { render, screen } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { LandingPage } from './landing-page';

vi.mock('@tanstack/react-router', () => ({
    // biome-ignore lint/style/useNamingConvention: mirrors the mocked export.
    Link: ({ to, children }: { to: string; children: ReactNode }): ReactElement => (
        <a href={to}>{children}</a>
    ),
}));

describe('LandingPage', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'es');
        render(<LandingPage />);
    });

    it('has one main heading with the value proposition', (): void => {
        expect(screen.getByRole('heading', { level: 1 }).textContent?.trim()).toBe(
            'Cuida a tu mascota de una manera más simple y organizada',
        );
    });

    it('links the actions to registration and to the features', (): void => {
        expect(screen.getByRole('link', { name: 'Comenzar ahora' }).getAttribute('href')).toBe(
            '/register',
        );
        expect(screen.getByRole('link', { name: 'Conocer más' }).getAttribute('href')).toBe(
            '#features',
        );
    });

    it('describes the hero photo', (): void => {
        expect(
            screen.getByRole('img', { name: 'Un golden retriever y un gato atigrado juntos' }),
        ).toBeDefined();
    });
});
