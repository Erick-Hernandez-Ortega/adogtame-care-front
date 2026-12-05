import { useRouter } from '@tanstack/react-router';
import type { ReactElement } from 'react';
import { toast } from 'sonner';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { ConfirmButton } from '@/shared/adogtame-care-ui/confirm-button/confirm-button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { answerInvitation } from '../api/answer-invitation';
import type { AnsweredInvitation } from '../contracts/invitation.contract';
import { getInvitationErrorMessage } from '../messages/get-invitation-error-message';

/** Where the invited person answers. The backend only lets the invited email in. */
export function InvitationPage({ invitationId }: { invitationId: string }): ReactElement {
    const router: ReturnType<typeof useRouter> = useRouter();
    const action: ApiAction = useApiAction(getInvitationErrorMessage);
    const isBlocked: boolean = !action.isReady || action.isPending;

    function answer(choice: 'accept' | 'reject'): void {
        void action.run(
            (): Promise<ApiResult<AnsweredInvitation>> =>
                answerInvitation({ data: { invitationId, action: choice } }),
            async ({ petId }: AnsweredInvitation): Promise<void> => {
                if (choice === 'accept') {
                    toast.success(m.invitation_accepted());
                    await router.navigate({ to: '/pets/$petId', params: { petId } });
                } else {
                    toast.success(m.invitation_rejected());
                    await router.navigate({ to: '/dashboard' });
                }
            },
        );
    }

    return (
        <section className="flex max-w-xl flex-col gap-4">
            <h1 className="text-[2rem] leading-tight font-bold">{m.invitation_received()}</h1>
            <p className="text-muted-foreground text-base">{m.invitation_received_description()}</p>
            <FormError message={action.errorMessage} />
            <div className="flex flex-wrap items-start gap-3">
                <Button disabled={isBlocked} onClick={(): void => answer('accept')}>
                    {m.invitation_accept()}
                </Button>
                <ConfirmButton
                    label={m.invitation_reject()}
                    question={m.invitation_reject_question()}
                    size="default"
                    disabled={isBlocked}
                    onConfirm={(): void => answer('reject')}
                />
            </div>
        </section>
    );
}
