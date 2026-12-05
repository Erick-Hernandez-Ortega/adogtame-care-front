import { type FormEvent, type ReactElement, useState } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import { TextField } from '@/shared/adogtame-care-ui/text-field/text-field';
import type { ApiAction } from '@/shared/api/types/api-action.types';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { useApiAction } from '@/shared/api/use-api-action';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { inviteCollaborator } from '../api/invite-collaborator';
import type { CreatedInvitation } from '../contracts/invitation.contract';
import { getInvitationErrorMessage } from '../messages/get-invitation-error-message';

interface InviteFormProps {
    petId: string;
    onInvited: (invitation: CreatedInvitation) => void;
}

export function InviteForm({ petId, onInvited }: InviteFormProps): ReactElement {
    const action: ApiAction = useApiAction(getInvitationErrorMessage);
    const [emailError, setEmailError] = useState<string | undefined>(undefined);

    async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();

        const form: HTMLFormElement = event.currentTarget;
        const email: string = String(new FormData(form).get('email') ?? '').trim();

        setEmailError(email === '' ? m.identity_email_required() : undefined);

        if (email === '') {
            return;
        }

        await action.run(
            (): Promise<ApiResult<CreatedInvitation>> =>
                inviteCollaborator({ data: { petId, email } }),
            (invitation: CreatedInvitation): void => {
                form.reset();
                onInvited(invitation);
            },
        );
    }

    return (
        <form method="post" noValidate onSubmit={handleSubmit} className="flex flex-col gap-3">
            <TextField
                name="email"
                type="email"
                label={m.invitation_email()}
                autoComplete="off"
                error={emailError}
            />
            <FormError message={action.errorMessage} />
            <Button
                type="submit"
                className="self-start"
                disabled={!action.isReady || action.isPending}
            >
                {m.invitation_send()}
            </Button>
        </form>
    );
}
