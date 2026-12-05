import { getErrorMessage } from '@/shared/api/get-error-message';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function getHealthErrorMessage(code: string): string {
    if (code === 'PET_NOT_FOUND') {
        return m.pet_error_not_available();
    }

    if (code === 'PET_MEDICATION_LIFECYCLE_CONFLICT') {
        return m.health_error_conflict();
    }

    if (code.endsWith('_NOT_FOUND')) {
        return m.health_error_not_found();
    }

    // `INVALID_REQUEST` is about the request itself, the others about a value.
    return code.startsWith('INVALID_') && code !== 'INVALID_REQUEST'
        ? m.health_error_invalid()
        : getErrorMessage(code);
}
