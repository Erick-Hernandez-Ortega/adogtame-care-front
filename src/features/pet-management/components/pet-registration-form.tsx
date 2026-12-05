import { Link, useRouter } from '@tanstack/react-router';
import type { ReactElement } from 'react';
import { toast } from 'sonner';

import { buttonVariants } from '@/shared/adogtame-care-ui/button/button-variants';
import type { ApiResult } from '@/shared/api/types/api-result.types';
import { m } from '@/shared/i18n/paraglide/messages.js';

import { registerPet } from '../api/register-pet';
import type { SavedPet } from '../contracts/pet.contract';
import type { PetRegistration } from '../contracts/pet-requests.contract';
import { PetForm } from './pet-form';

export function PetRegistrationForm(): ReactElement {
    const router: ReturnType<typeof useRouter> = useRouter();

    async function handleSaved(pet: SavedPet): Promise<void> {
        toast.success(m.pet_registered({ name: pet.name }));
        await router.navigate({ to: '/dashboard' });
    }

    return (
        <PetForm
            send={(pet: PetRegistration): Promise<ApiResult<SavedPet>> =>
                registerPet({ data: pet })
            }
            onSaved={handleSaved}
            submitLabel={m.pet_save()}
            cancel={
                <Link to="/dashboard" className={buttonVariants({ variant: 'outline' })}>
                    {m.cancel()}
                </Link>
            }
        />
    );
}
