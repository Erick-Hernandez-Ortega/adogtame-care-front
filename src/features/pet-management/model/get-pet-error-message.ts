import { getErrorMessage } from '@/shared/api/get-error-message';
import { m } from '@/shared/i18n/paraglide/messages.js';

export function getPetErrorMessage(code: string): string {
    return code === 'INVALID_PET' ? m.pet_error_invalid() : getErrorMessage(code);
}
