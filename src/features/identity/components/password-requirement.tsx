import { Circle, CircleCheck } from 'lucide-react';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';

import { getPasswordRuleMessage } from '../messages/get-password-rule-message';
import { meetsPasswordPolicy } from '../validations/meets-password-policy';

interface PasswordRequirementProps {
    id: string;
    password: string;
    /** The form was sent with a password that breaks the rule. */
    isRejected: boolean;
}

/** Live check of the password rule. The icon and a hidden text carry the state. */
export function PasswordRequirement(props: PasswordRequirementProps): ReactElement {
    const isMet: boolean = meetsPasswordPolicy(props.password);
    const Icon: typeof Circle = isMet ? CircleCheck : Circle;

    return (
        <p
            id={props.id}
            className={cn(
                'text-muted-foreground flex items-center gap-2 text-sm',
                props.isRejected && 'text-destructive',
            )}
        >
            <Icon aria-hidden="true" className={cn('size-4 shrink-0', isMet && 'text-success')} />
            {getPasswordRuleMessage()}
            {isMet && <span className="sr-only">{m.identity_requirement_met()}</span>}
        </p>
    );
}
