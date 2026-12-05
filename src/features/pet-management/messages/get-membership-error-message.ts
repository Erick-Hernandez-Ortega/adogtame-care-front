import { getErrorMessage } from '@/shared/api/get-error-message';
import type { MessageBuilder } from '@/shared/api/types/message-builder.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

const MESSAGES: ReadonlyMap<string, MessageBuilder> = new Map<string, MessageBuilder>([
    ['PET_NOT_FOUND', (): string => m.pet_error_not_available()],
    ['PET_MEMBER_NOT_FOUND', (): string => m.member_error_not_found()],
    ['PET_MEMBER_INACTIVE', (): string => m.member_error_not_found()],
    ['SELF_REMOVAL_NOT_SUPPORTED', (): string => m.member_error_self_removal()],
    ['LAST_OWNER_CANNOT_LEAVE', (): string => m.member_error_last_owner()],
    ['LAST_OWNER_CANNOT_BE_REMOVED', (): string => m.member_error_last_owner()],
]);

export function getMembershipErrorMessage(code: string): string {
    return MESSAGES.get(code)?.() ?? getErrorMessage(code);
}
