import { getErrorMessage } from '@/shared/api/get-error-message';
import type { MessageBuilder } from '@/shared/api/types/message-builder.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

const MESSAGES: ReadonlyMap<string, MessageBuilder> = new Map<string, MessageBuilder>([
    ['PET_NOT_FOUND', (): string => m.pet_error_not_available()],
    ['INVALID_EMAIL', (): string => m.identity_email_invalid()],
    ['INVALID_REQUEST', (): string => m.error_invalid_request()],
    ['ALREADY_PET_MEMBER', (): string => m.invitation_error_already_member()],
    ['INVITATION_ALREADY_PENDING', (): string => m.invitation_error_pending()],
    ['INVITATION_NOT_FOUND', (): string => m.invitation_error_not_found()],
    ['INVITATION_EXPIRED', (): string => m.invitation_error_expired()],
    ['INVITATION_NOT_PENDING', (): string => m.invitation_error_answered()],
    ['INVITATION_NOT_ACCEPTABLE', (): string => m.invitation_error_not_acceptable()],
]);

export function getInvitationErrorMessage(code: string): string {
    return MESSAGES.get(code)?.() ?? getErrorMessage(code);
}
