import type { ReactElement } from 'react';

import { Button } from '@/shared/adogtame-care-ui/button/button';
import { ConfirmButton } from '@/shared/adogtame-care-ui/confirm-button/confirm-button';
import { FormError } from '@/shared/adogtame-care-ui/form-error/form-error';
import type { ApiResult } from '@/shared/api/api-result';
import { type ApiAction, useApiAction } from '@/shared/api/use-api-action';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { setPetStatus } from '../api/set-pet-status';
import { getPetErrorMessage } from '../model/get-pet-error-message';
import type { PetDetail } from '../model/pet-detail';

/** Lets an owner archive a pet, or bring it back. */
export function PetArchiveAction({ pet }: { pet: PetDetail }): ReactElement | null {
    const action: ApiAction = useApiAction(getPetErrorMessage);

    if (pet.role !== 'OWNER') {
        return null;
    }

    function change(operation: 'archive' | 'restore'): void {
        void action.run(
            (): Promise<ApiResult<null>> =>
                setPetStatus({ data: { petId: pet.id, action: operation } }),
        );
    }

    const isBlocked: boolean = !action.isReady || action.isPending;

    return (
        <div className="flex flex-col items-start gap-2">
            {pet.status === 'ACTIVE' ? (
                <ConfirmButton
                    label={m.pet_archive()}
                    question={m.pet_archive_question({ name: pet.name })}
                    size="default"
                    disabled={isBlocked}
                    onConfirm={(): void => change('archive')}
                />
            ) : (
                <Button disabled={isBlocked} onClick={(): void => change('restore')}>
                    {m.pet_restore()}
                </Button>
            )}
            <FormError message={action.errorMessage} />
        </div>
    );
}
