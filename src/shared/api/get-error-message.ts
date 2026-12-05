import { m } from '@/shared/i18n/paraglide/messages.js';

import { CLIENT_ERROR_CODES } from './constants/api-error.constants';
import type { MessageBuilder } from './types/message-builder.types';

// Cross cutting codes only: each feature translates the codes of its own endpoints.
const ERROR_MESSAGES: ReadonlyMap<string, MessageBuilder> = new Map<string, MessageBuilder>([
    ['UNAUTHENTICATED', (): string => m.error_unauthenticated()],
    ['INVALID_REQUEST', (): string => m.error_invalid_request()],
    ['RATE_LIMIT_EXCEEDED', (): string => m.error_rate_limit()],
    ['DATABASE_UNAVAILABLE', (): string => m.error_unavailable()],
    [CLIENT_ERROR_CODES.network, (): string => m.error_network()],
]);

/** Translated message for an error code. The backend `message` is never shown. */
export function getErrorMessage(code: string): string {
    const buildMessage: MessageBuilder | undefined = ERROR_MESSAGES.get(code);

    return buildMessage === undefined ? m.error_unexpected() : buildMessage();
}
