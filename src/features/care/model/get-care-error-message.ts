import { getErrorMessage } from '@/shared/api/get-error-message';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function getCareErrorMessage(code: string): string {
    if (code === 'PET_NOT_FOUND') {
        return m.pet_error_not_available();
    }

    if (code === 'CARE_ROUTINE_NOT_FOUND') {
        return m.care_error_not_found();
    }

    if (code === 'INVALID_ACTIVITY_COMPLETED_AT') {
        return m.care_error_future();
    }

    return code.startsWith('INVALID_') && code !== 'INVALID_REQUEST'
        ? m.care_error_invalid()
        : getErrorMessage(code);
}
