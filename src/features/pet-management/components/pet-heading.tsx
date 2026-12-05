import { Cat, Dog, type LucideIcon } from 'lucide-react';
import type { ReactElement } from 'react';

import { m } from '@/shared/i18n/paraglide/messages.js';
import { cn } from '@/shared/lib/utils';

import type { PetSummary } from '../contracts/pet.contract';
import { getSpeciesLabel } from '../messages/get-species-label';

export function PetHeading({ pet }: { pet: PetSummary }): ReactElement {
    const Icon: LucideIcon = pet.species === 'DOG' ? Dog : Cat;

    return (
        <div className="flex items-center gap-4">
            <span
                className={cn(
                    'flex size-16 shrink-0 items-center justify-center rounded-2xl',
                    pet.species === 'DOG'
                        ? 'bg-highlight-soft text-highlight'
                        : 'bg-brand-soft text-brand',
                )}
            >
                <Icon aria-hidden="true" className="size-9" strokeWidth={1.5} />
            </span>
            <div className="flex min-w-0 flex-col">
                <h1 className="text-[2rem] leading-tight font-bold break-words">{pet.name}</h1>
                <p className="text-muted-foreground text-sm">
                    {getSpeciesLabel(pet.species)} • {pet.breed.name}
                </p>
                {pet.status === 'ARCHIVED' && (
                    <span className="bg-muted mt-1 w-fit rounded-full px-2 py-0.5 text-xs">
                        {m.pet_status_archived()}
                    </span>
                )}
            </div>
        </div>
    );
}
