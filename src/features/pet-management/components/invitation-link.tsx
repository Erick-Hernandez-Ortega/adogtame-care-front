import { type FocusEvent, type ReactElement, useState } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { ConfirmButton } from '@/shared/adogtame-care-ui/confirm-button/confirm-button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { Input } from '@/shared/adogtame-care-ui/input/input';
import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { answerInvitation } from '../api/answer-invitation';
import type { AnsweredInvitation, CreatedInvitation } from '../contracts/invitation.contract';
import { getInvitationErrorMessage } from '../messages/get-invitation-error-message';

interface InvitationLinkProps {
    invitation: CreatedInvitation;
    onCancelled: () => void;
}

/** The link to send to the invited person. The backend cannot list it again. */
export function InvitationLink({ invitation, onCancelled }: InvitationLinkProps): ReactElement {
    const action: ApiAction = useApiAction(getInvitationErrorMessage);
    const [isCopied, setIsCopied] = useState<boolean>(false);
    // Only rendered after an action in the browser, so `window` exists.
    const url: string = `${window.location.origin}/invitations/${invitation.id}`;

    function cancel(): void {
        void action.run(
            (): Promise<ApiResult<AnsweredInvitation>> =>
                answerInvitation({ data: { invitationId: invitation.id, action: 'cancel' } }),
            onCancelled,
        );
    }

    async function copy(): Promise<void> {
        await navigator.clipboard.writeText(url);
        setIsCopied(true);
    }

    return (
        <div role="status" className="bg-secondary flex flex-col gap-3 rounded-xl p-4">
            <p className="text-sm">{m.invitation_created({ email: invitation.email })}</p>
            <Input
                readOnly={true}
                value={url}
                aria-label={m.invitation_link()}
                onFocus={(event: FocusEvent<HTMLInputElement>): void =>
                    event.currentTarget.select()
                }
            />
            <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" onClick={(): void => void copy()}>
                    {isCopied ? m.copied() : m.copy_link()}
                </Button>
                <ConfirmButton
                    label={m.invitation_cancel()}
                    question={m.invitation_cancel_question({ email: invitation.email })}
                    variant="ghost"
                    disabled={action.isPending}
                    onConfirm={cancel}
                />
            </div>
            <FormError message={action.errorMessage} />
        </div>
    );
}
