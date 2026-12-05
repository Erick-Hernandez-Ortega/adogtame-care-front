import { m } from '@/shared/i18n/paraglide/messages.js';

import {
    PASSWORD_POLICY_MAXIMUM_LENGTH,
    PASSWORD_POLICY_MINIMUM_LENGTH,
} from '../constants/credentials.constants';

export function getPasswordRuleMessage(): string {
    return m.identity_password_rule({
        minimum: PASSWORD_POLICY_MINIMUM_LENGTH,
        maximum: PASSWORD_POLICY_MAXIMUM_LENGTH,
    });
}
