import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';

import { LocaleSwitcher } from '@/app/layouts/locale-switcher';
import {
    type Locale,
    overwriteGetLocale,
    overwriteSetLocale,
} from '@/shared/i18n/paraglide/runtime.js';

describe('LocaleSwitcher', (): void => {
    let currentLocale: Locale = 'en';
    const changeLocale: Mock<(locale: Locale) => void> = vi.fn();

    beforeEach((): void => {
        currentLocale = 'en';
        changeLocale.mockReset();
        overwriteGetLocale((): Locale => currentLocale);
        overwriteSetLocale(changeLocale);
    });

    it('marks the current language as pressed', (): void => {
        currentLocale = 'es';

        render(<LocaleSwitcher />);

        expect(screen.getByRole('button', { name: 'Español' }).getAttribute('aria-pressed')).toBe(
            'true',
        );
        expect(screen.getByRole('button', { name: 'English' }).getAttribute('aria-pressed')).toBe(
            'false',
        );
    });

    it('names the group in the current language', (): void => {
        currentLocale = 'es';

        render(<LocaleSwitcher />);

        expect(screen.getByRole('group', { name: 'Idioma' })).toBeDefined();
    });

    it('changes the language when another one is chosen', (): void => {
        render(<LocaleSwitcher />);

        fireEvent.click(screen.getByRole('button', { name: 'Español' }));

        expect(changeLocale.mock.calls[0]?.[0]).toBe('es');
    });
});
