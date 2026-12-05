import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';

import { PetTabs } from '@/app/layouts/pet-tabs';
import { PetHeading } from '@/features/pet-management/components/pet-heading';
import type { PetDetail } from '@/features/pet-management/contracts/pet.contract';
import { m } from '@/shared/i18n/paraglide/messages.js';

interface PetFrameProps {
    pet: PetDetail;
    children: ReactNode;
}

/** Frame shared by the pages of one pet. */
export function PetFrame({ pet, children }: PetFrameProps): ReactElement {
    return (
        <div className="flex max-w-4xl flex-col gap-6">
            <Link to="/dashboard" className="text-primary flex w-fit items-center gap-2 text-sm">
                <ArrowLeft aria-hidden="true" className="size-4" />
                {m.back()}
            </Link>
            <PetHeading pet={pet} />
            <PetTabs petId={pet.id} />
            {children}
        </div>
    );
}
