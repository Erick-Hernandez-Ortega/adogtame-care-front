import { useRouter } from '@tanstack/react-router';
import type { ReactElement } from 'react';
import { toast } from 'sonner';

import { ConfirmButton } from '@/shared/adogtame-care-ui/confirm-button/confirm-button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import type { ApiResult } from '@/shared/api/api-result';
import { type ApiAction, useApiAction } from '@/shared/api/use-api-action';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { leavePet } from '../api/leave-pet';
import { getMembershipErrorMessage } from '../model/get-membership-error-message';
import type { PetSummary } from '../model/pet-summary';

export function LeavePetAction({ pet }: { pet: PetSummary }): ReactElement {
    const router: ReturnType<typeof useRouter> = useRouter();
    const action: ApiAction = useApiAction(getMembershipErrorMessage);

    async function handleLeft(): Promise<void> {
        toast.success(m.pet_left({ name: pet.name }));
        await router.navigate({ to: '/dashboard' });
    }

    return (
        <div className="flex flex-col items-start gap-2">
            <ConfirmButton
                label={m.pet_leave()}
                question={m.pet_leave_question({ name: pet.name })}
                variant="ghost"
                disabled={!action.isReady || action.isPending}
                onConfirm={(): void =>
                    void action.run(
                        (): Promise<ApiResult<null>> => leavePet({ data: { petId: pet.id } }),
                        handleLeft,
                    )
                }
            />
            <FormError message={action.errorMessage} />
        </div>
    );
}
