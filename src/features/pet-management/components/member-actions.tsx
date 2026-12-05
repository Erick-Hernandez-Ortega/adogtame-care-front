import type { ReactElement } from 'react';

import { ConfirmButton } from '@/shared/adogtame-care-ui/confirm-button/confirm-button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { changePetMember } from '../api/change-pet-member';
import { getMembershipErrorMessage } from '../messages/get-membership-error-message';
import type { PetMember } from '../types/pet-member.types';

interface MemberActionsProps {
    petId: string;
    member: PetMember;
}

/** What an owner can do with another member. */
export function MemberActions({ petId, member }: MemberActionsProps): ReactElement {
    const action: ApiAction = useApiAction(getMembershipErrorMessage);
    const isBlocked: boolean = !action.isReady || action.isPending;

    function change(operation: 'promote' | 'remove'): void {
        void action.run(
            (): Promise<ApiResult<null>> =>
                changePetMember({
                    data: { petId, membershipId: member.membershipId, action: operation },
                }),
        );
    }

    return (
        <div className="flex flex-wrap items-center gap-2">
            {member.role === 'COLLABORATOR' && (
                <ConfirmButton
                    label={m.member_promote()}
                    question={m.member_promote_question({ email: member.email })}
                    disabled={isBlocked}
                    onConfirm={(): void => change('promote')}
                />
            )}
            <ConfirmButton
                label={m.remove()}
                question={m.member_remove_question({ email: member.email })}
                variant="ghost"
                disabled={isBlocked}
                onConfirm={(): void => change('remove')}
            />
            <FormError message={action.errorMessage} />
        </div>
    );
}
