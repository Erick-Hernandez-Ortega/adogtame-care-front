import { beforeEach, describe, expect, it } from 'vitest';

import { type Locale, overwriteGetLocale } from '@/shared/i18n/paraglide/runtime.js';

import { getErrorMessage } from './get-error-message';

describe('getErrorMessage', (): void => {
    beforeEach((): void => {
        overwriteGetLocale((): Locale => 'es');
    });

    it('translates a known code', (): void => {
        expect(getErrorMessage('NETWORK_ERROR')).toBe('No se pudo conectar con el servidor.');
    });

    it('falls back to a generic message for unknown codes', (): void => {
        expect(getErrorMessage('constructor')).toBe('Algo salió mal. Inténtalo de nuevo.');
    });
});
