import { Link, useRouter } from '@tanstack/react-router';
import type { ReactElement } from 'react';
import { toast } from 'sonner';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { updatePet } from '../api/update-pet';
import type { PetDetail } from '../contracts/pet.contract';
import type { PetRegistration } from '../contracts/pet-requests.contract';
import { buildPetUpdate } from '../mappers/build-pet-update';
import { toPetFormValues } from '../mappers/to-pet-form-values';
import { PetForm } from './pet-form';

export function PetEditForm({ pet }: { pet: PetDetail }): ReactElement {
    const router: ReturnType<typeof useRouter> = useRouter();

    async function handleSaved(): Promise<void> {
        toast.success(m.pet_updated());
        await router.navigate({ to: '/pets/$petId', params: { petId: pet.id } });
    }

    return (
        <PetForm
            defaults={toPetFormValues(pet)}
            send={(edited: PetRegistration): Promise<ApiResult<PetDetail>> =>
                updatePet({ data: { petId: pet.id, profile: buildPetUpdate(edited, pet) } })
            }
            onSaved={handleSaved}
            submitLabel={m.save_changes()}
            cancel={
                <Link
                    to="/pets/$petId"
                    params={{ petId: pet.id }}
                    className={buttonVariants({ variant: 'outline' })}
                >
                    {m.cancel()}
                </Link>
            }
        />
    );
}
